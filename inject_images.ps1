$htmlPath = "C:\Users\Ashraf\.gemini\antigravity\scratch\vision_board_2026\vision_board.html"
$imageDir = "C:\Users\Ashraf\.gemini\antigravity\brain\bfb1f65f-34c1-4abe-a2a6-ccc728d01a54"

$images = @(
    @{ file="tropical_focus_party_1765742360745.png"; desc="The Tropical Focus: Bubble of Peace"; plan="I want to work from anywhere. All-inclusive resort, party all around me, but I'm in my bubble of peace and focus on the laptop. Achieving freedom." },
    @{ file="power_dinner_steak_1765742376547.png"; desc="The Power Dinner: Money Talk"; plan="Always talking about money and how my money can make me more money. Discussing business opportunities at a nice dinner." },
    @{ file="travel_closer_bar_1765742403234.png"; desc="The Travelling Closer"; plan="Turning serious situations into friendly banter with laughter and relaxation. Dinners with important individuals closing deals." },
    @{ file="penthouse_lexus_lfa_1765742418004.png"; desc="The Penthouse: Lexus LFA"; plan="My white Lexus LFA parked INSIDE my penthouse overlooking the Toronto skyline. The ultimate symbol of achievement." },
    @{ file="lexus_lc500_driving_interior_1765742441336.png"; desc="Driving The Dream: LC500 Interior"; plan="Driving my Lexus LC500 through the city at night. Wearing my Patek, dashboard glowing, Toronto lights passing by." },
    @{ file="tropical_sunset_laptop_1765742468693.png"; desc="Location Independence: Golden Hour"; plan="Constantly traveling. Working from the most beautiful places on earth. Free of addiction, full of purpose." },
    @{ file="city_walk_london_1765742491559.png"; desc="The Travelling Entrepreneur"; plan="Walking with purpose in London or NYC. Wearing the trench coat, moving to the next deal. I want to be that travelling closer." },
    @{ file="private_jet_interior_1765742509813.png"; desc="High Altitude Business"; plan="Discussing rich activities around the world. Freedom to travel anywhere, anytime, in total comfort." },
    @{ file="casual_leather_jacket_1765742532554.png"; desc="Casual Luxury: The Balcony"; plan="Relaxed but powerful. Leather jacket look, overlooking the city I conquered. Friendly, happy, and successful." },
    @{ file="prada_suit_watch_detail_1765742555752.png"; desc="Details of Success: Prada & Patek"; plan="Expensive Prada suit, expensive Grand Seiko or Patek watch. The details matter. Always in full suits or high-end casual." },
    @{ file="lexus_lc500_exterior_city_1765742581288.png"; desc="Night Rider: Lexus LC500"; plan="My car on the move. Neon lights reflecting on the sleek body. Driving into the future I created." },
    @{ file="boardroom_presentation_1765742629550.png"; desc="The Empire Builder"; plan="Closing deals for the companies I create and represent. Commanding the room. Making big moves." },
    @{ file="yacht_mediterranean_1765742651473.png"; desc="Rich Activities: Yacht Life"; plan="Discussing business opportunities while enjoying the best life has to offer. Mediterranean sun, open ocean." },
    @{ file="penthouse_view_suit_1765742668520.png"; desc="The Visionary: Overlooking Toronto"; plan="Standing in my penthouse, suit on, looking out at the CN Tower. Contemplating the next move. Total dominance." },
    @{ file="hotel_arrival_luxury_1765742693294.png"; desc="Arrival in Style"; plan="Arriving at the best hotels in the world. Trench coat, sunglasses. Living the perfect life." }
)

$dataObjects = @()
$idCounter = 1

foreach ($item in $images) {
    # Find matching file logic similar to python
    $prefix = $item.file.Replace(".png", "")
    $possibleFiles = Get-ChildItem -Path $imageDir -Filter "$prefix*.png" | Sort-Object LastWriteTime -Descending
    
    if ($possibleFiles.Count -gt 0) {
        $filePath = $possibleFiles[0].FullName
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $b64 = [Convert]::ToBase64String($bytes)
        $uri = "data:image/png;base64,$b64"
        
        $obj = @{
            id = $idCounter
            image = $uri
            description = $item.desc
            plan = $item.plan
        }
        $dataObjects += $obj
        $idCounter++
    }
}

$jsonStr = $dataObjects | ConvertTo-Json -Depth 10 -Compress
# PowerShell escapes unicode often, ensure it's clean for JS. 
# actually ConvertTo-Json should be fine for this variable assignment.

$content = Get-Content -Path $htmlPath -Raw -Encoding UTF8

# Regex to find the placeholder or existing array
# We look for: const defaultSteps = [ ... ];
$pattern = 'const defaultSteps = \[.*\];'
$replacement = "const defaultSteps = $jsonStr;"

# Use DotNet regex for multi-line replacement if needed, 
# but simply replacing text might be easier if we can locate start/end
$startMarker = "const defaultSteps = ["
$endMarker = "];"
$startIdx = $content.IndexOf($startMarker)

if ($startIdx -ge 0) {
    $endIdx = $content.IndexOf($endMarker, $startIdx)
    if ($endIdx -ge 0) {
        $prefix = $content.Substring(0, $startIdx + $startMarker.Length)
        $suffix = $content.Substring($endIdx)
        # We want to inject inside the brackets. 
        # But wait, ConvertTo-Json returns the brackets [ ... ]
        # So let's replace the whole assignment
        
        $newContent = $content.Substring(0, $startIdx) + "const defaultSteps = " + $jsonStr + ";" + $content.Substring($endIdx + $endMarker.Length)
        $newContent | Set-Content -Path $htmlPath -Encoding UTF8
        Write-Host "Successfully injected images."
    }
} else {
    Write-Host "Could not find placeholder."
}
