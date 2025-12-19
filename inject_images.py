import base64
import json
import os

html_path = r"C:\Users\Ashraf\.gemini\antigravity\scratch\vision_board_2026\vision_board.html"
image_dir = r"C:\Users\Ashraf\.gemini\antigravity\brain\bfb1f65f-34c1-4abe-a2a6-ccc728d01a54"

# Image mappings based on generated filenames and user's passionate text
images = [
    {
        "file": "tropical_focus_party_1765742360745.png",
        "desc": "The Tropical Focus: Bubble of Peace",
        "plan": "I want to work from anywhere. All-inclusive resort, party all around me, but I'm in my bubble of peace and focus on the laptop. Achieving freedom."
    },
    {
        "file": "power_dinner_steak_1765742376547.png",
        "desc": "The Power Dinner: Money Talk",
        "plan": "Always talking about money and how my money can make me more money. Discussing business opportunities at a nice dinner."
    },
    {
        "file": "travel_closer_bar_1765742403234.png",
        "desc": "The Travelling Closer",
        "plan": "Turning serious situations into friendly banter with laughter and relaxation. Dinners with important individuals closing deals."
    },
    {
        "file": "penthouse_lexus_lfa_1765742418004.png",
        "desc": "The Penthouse: Lexus LFA",
        "plan": "My white Lexus LFA parked INSIDE my penthouse overlooking the Toronto skyline. The ultimate symbol of achievement."
    },
    {
        "file": "lexus_lc500_driving_interior_1765742441336.png",
        "desc": "Driving The Dream: LC500 Interior",
        "plan": "Driving my Lexus LC500 through the city at night. Wearing my Patek, dashboard glowing, Toronto lights passing by."
    },
    {
        "file": "tropical_sunset_laptop_1765742468693.png",
        "desc": "Location Independence: Golden Hour",
        "plan": "Constantly traveling. Working from the most beautiful places on earth. Free of addiction, full of purpose."
    },
    {
        "file": "city_walk_london_1765742491559.png",
        "desc": "The Travelling Entrepreneur",
        "plan": "Walking with purpose in London or NYC. Wearing the trench coat, moving to the next deal. I want to be that travelling closer."
    },
    {
        "file": "private_jet_interior_1765742509813.png",
        "desc": "High Altitude Business",
        "plan": "Discussing rich activities around the world. Freedom to travel anywhere, anytime, in total comfort."
    },
    {
        "file": "casual_leather_jacket_1765742532554.png",
        "desc": "Casual Luxury: The Balcony",
        "plan": "Relaxed but powerful. Leather jacket look, overlooking the city I conquered. Friendly, happy, and successful."
    },
    {
        "file": "prada_suit_watch_detail_1765742555752.png",
        "desc": "Details of Success: Prada & Patek",
        "plan": "Expensive Prada suit, expensive Grand Seiko or Patek watch. The details matter. Always in full suits or high-end casual."
    },
    {
        "file": "lexus_lc500_exterior_city_1765742581288.png",
        "desc": "Night Rider: Lexus LC500",
        "plan": "My car on the move. Neon lights reflecting on the sleek body. Driving into the future I created."
    },
    {
        "file": "boardroom_presentation.png", # Placeholder name, will act as placeholder if not found or update in next step
        "desc": "The Empire Builder",
        "plan": "Closing deals for the companies I create and represent. Commanding the room. Making big moves."
    },
    {
        "file": "yacht_mediterranean.png",
        "desc": "Rich Activities: Yacht Life",
        "plan": "Discussing business opportunities while enjoying the best life has to offer. Mediterranean sun, open ocean."
    },
    {
        "file": "penthouse_view_suit.png",
        "desc": "The Visionary: Overlooking Toronto",
        "plan": "Standing in my penthouse, suit on, looking out at the CN Tower. Contemplating the next move. Total dominance."
    },
    {
        "file": "hotel_arrival_luxury.png",
        "desc": "Arrival in Style",
        "plan": "Arriving at the best hotels in the world. Trench coat, sunglasses. Living the perfect life."
    }
]

data_objects = []

for i, item in enumerate(images):
    # Search for the actual file if timestamp makes it vary, or use exact match
    # Simple exact match logic for now, assuming I update the list with generated names
    # Or better: search the directory for the most recent file matching the prefix
    
    prefix = item["file"].replace(".png", "")
    if "_" in prefix and prefix.split("_")[-1].isdigit():
         # It has a timestamp already, use it
         possible_files = [item["file"]]
    else:
         # Find file starting with prefix
         possible_files = [f for f in os.listdir(image_dir) if f.startswith(prefix) and f.endswith(".png")]
         possible_files.sort(reverse=True) # Get latest
    
    if possible_files:
        file_path = os.path.join(image_dir, possible_files[0])
        try:
            with open(file_path, "rb") as f:
                b64 = base64.b64encode(f.read()).decode('utf-8')
                mime = "image/png"
                uri = f"data:{mime};base64,{b64}"
                
                data_objects.append({
                    "id": i + 1,
                    "image": uri,
                    "description": item["desc"],
                    "plan": item["plan"]
                })
        except Exception as e:
            print(f"Error reading {file_path}: {e}")

# Read HTML
with open(html_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace Placeholder
# We need to find the array and replace it. 
# It might have data from previous run or be empty.
# We look for "const defaultSteps = [" substring and closing "];"
start_marker = "const defaultSteps = ["
end_marker = "];"
start_idx = content.find(start_marker)
end_idx = content.find(end_marker, start_idx)

if start_idx != -1 and end_idx != -1:
    json_str = json.dumps(data_objects, indent=4)
    # create new content
    new_content = content[:start_idx + len(start_marker)] + json_str[1:-1] + content[end_idx:]
    
    # Write back
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("Successfully injected images.")
else:
    print("Could not find placeholder in HTML.")
