param(
  [int]$Port = 8090
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Endpoint = New-Object System.Net.IPEndPoint([System.Net.IPAddress]::Loopback, $Port)
$Listener = New-Object System.Net.Sockets.TcpListener($Endpoint)
$Listener.Start()

Write-Host "CTLAS server running at http://localhost:$Port/" -ForegroundColor Cyan

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
}

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $RequestLine = $Reader.ReadLine()
      while ($true) {
        $HeaderLine = $Reader.ReadLine()
        if ([string]::IsNullOrEmpty($HeaderLine)) { break }
      }

      if (-not [string]::IsNullOrEmpty($RequestLine)) {
        $Parts = $RequestLine.Split(' ')
        $RawUrl = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
        $CleanPath = ($RawUrl.Split('?')[0]).TrimStart('/')
        $CleanPath = [Uri]::UnescapeDataString($CleanPath)
        if ([string]::IsNullOrWhiteSpace($CleanPath)) {
          $CleanPath = "index.html"
        }

        $FullCandidate = [System.IO.Path]::GetFullPath((Join-Path $Root ($CleanPath -replace '/', '\')))
        $FullRoot = [System.IO.Path]::GetFullPath($Root)

        if ($FullCandidate.StartsWith($FullRoot, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path $FullCandidate) -and -not (Get-Item $FullCandidate).PSIsContainer) {
          $BodyBytes = [System.IO.File]::ReadAllBytes($FullCandidate)
          $Ext = [System.IO.Path]::GetExtension($FullCandidate).ToLowerInvariant()
          $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
          $HeaderText = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`nContent-Length: $($BodyBytes.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderText)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
        } else {
          $NotFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $HeaderText = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($NotFoundBytes.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderText)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($NotFoundBytes, 0, $NotFoundBytes.Length)
        }
        $Stream.Flush()
      }
    } catch {
      # Ignore client early close
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
