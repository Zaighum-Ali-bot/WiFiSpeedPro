/* WiFiSpeedPro — 1,500-tool catalog hub.
   Source: the owner's PDF "Internet & Wi-Fi Intelligence: 1,500 Feature
   Catalog" (Updated). Part I 1-200 is listed in the PDF by category and
   key modules, so those entries are managed under the PDF categories;
   Part II 201-1200 is exactly the PDF matrix (50 domains x 20 standard
   operational modules, consolidated into parameterized templates as the
   PDF's own deduplication audit requires); Part III 1201-1500 and
   S-01-S-15 use the PDF titles and descriptions (assets/catalog-data.js).

   Honest status, never inflated:
   - Live / Calculator: a real browser tool runs here, or the entry opens
     the existing working tool on this site. Shared engines are named as
     shared engines — 1,500 entries are not 1,500 separate programs.
   - Guide: real written guidance or the existing guide section. Counted
     separately as guide-only.
   - Agent-required: needs device sensors, router/LAN access or a native
     agent a web page does not have.
   - Backend-later: needs a server, database, maintained dataset or
     accounts. These stay in this hub only and must never become separate
     indexed pages until they really work (the PDF noindex gatekeeper).
   Working = Live + Calculator + Guide. Missing = 1,500 - Working.
   PUBLIC RULE (owner, 2026-12-18): visitors see working tools only.
   Agent-required, backend-later and strategic items are never pushed
   into ENTRIES, so they cannot appear in the library, search, Ctrl+K,
   related tools or any other public UI. Their counts and plans live
   only in the owner's private publish notes, kept outside the
   public folder (assets/publish/README.txt is public-safe only).
   This file and its data load lazily, only when the catalog is opened,
   so the speed-test first screen never pays for it. */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
var STATUS={live:"Live",calc:"Calculator",guide:"Guide"};

/* ---------------- Part I: 1-200, PDF categories ---------------- */
var CORE=[
[1,"Radio & Signal Intelligence",["Live Spectrum Analyzer","Channel Width Optimizer","Hidden Interference Detector","DFS Event Monitor","Noise Floor Tracker","Signal-to-Noise Map","Channel Occupancy Scanner","Airtime Utilization Monitor","Beacon and Probe Analyzer","Radio Health Score"]],
[11,"Wi-Fi Generations & Advanced PHY",["OFDMA Validator","MU-MIMO Analyzer","Wi-Fi 7 MLO Tester","Preamble Puncturing Checker","TWT Analyzer","320 MHz Channel Planner","Wi-Fi 6E/7 Band Readiness","Wi-Fi 8 Readiness Guide"]],
[19,"Roaming, Mesh & AP Management",["Seamless Roaming Benchmark","802.11k/v/r Tester","Sticky Client Detector","Mesh Backhaul Analyzer","Mesh Self-Healing Monitor","AP Load Balancing","AP Placement Optimizer"]],
[26,"Wireless Security",["Rogue AP Detector","Evil Twin Warning","WPA3 Enterprise Test","802.1X/RADIUS Suite","Deauthentication Alerting","PMF Enforcement Check","Wireless Intrusion Timeline","SSID Security Posture Audit"]],
[34,"Router, ISP & Operations",["Router Config Backup and Diff","Firmware Vulnerability Watch","ISP Wi-Fi vs WAN Separation","Wireless SLA Monitor","Router Reboot History","Gateway Health Monitor","ISP Escalation Evidence Pack"]],
[41,"Smart Home & IoT",["Zigbee/Bluetooth Coexistence","Thread Network Health","IoT Reliability Score","IoT Segmentation Auditor","Smart Home Device Inventory"]],
[46,"User Experience & Pro Tools",["Wi-Fi Calling Analyzer","Gaming Latency Lab","Indoor Site Survey","Venue Certification","Wireless Digital Twin"]],
[51,"RF Engineering",["RF Fingerprinting","Channel Occupancy Prediction","Multipath Analyzer","Antenna Pattern Planner","Link Budget Calculator","Free-Space Path Loss Calculator","Fresnel Zone Planner","EIRP and Antenna Gain Calculator","Interference Source Locator","RF Survey Report Builder"]],
[61,"Enterprise Operations",["Configuration Drift Detector","Change Impact Predictor","Capacity Planning Calculator","Root-Cause Analysis","MAC Privacy Auditor","Fleet Health Dashboard","AP Lifecycle Planner","License and Support Tracker","Change Window Planner","Enterprise Wireless Report"]],
[71,"Security, Next-Gen & AI",["PMF Validator","DNS Privacy Checker","Encrypted DNS Auditor","5G FWA Integration","Satellite Integration","UWB Positioning","Li-Fi Readiness","AI Anomaly Detection","Natural-Language Telemetry Query","Wireless Threat Hunting","Certificate Expiry Watch","RADIUS Health Monitor","Guest Access Analytics","Location Analytics Privacy Check","Wi-Fi Sensing Controls","Spectrum Sharing Planner","6 GHz AFC Coordinator","Outdoor Wireless Planner","Stadium High-Density Design","Hospital Wireless Assurance","Warehouse Roaming Assurance","Campus Wireless Analytics","Retail Guest Wi-Fi Analytics","Hotel Wi-Fi Assurance","Airport Wireless Operations","Industrial Wireless Assurance","Wireless Sustainability Score","Wireless Accessibility Score","Global Wireless Benchmark (Anonymous Aggregator)","Cross-Device & Router Environment Matrix"]],
[101,"Adapter, Firmware & Config Eng.",["Driver Regression Lab","Firmware Canary","Policy-as-Code Validator","PoE Budget Planner","Uplink Auditor","Adapter Capability Checker","Antenna and Cable Inventory","Config Template Builder","Firmware Rollback Planner","Hardware Compatibility Matrix"]],
[111,"LAN Dependencies & Services",["Switch-to-AP Mapper","VLAN Tagging Checker","DHCP Lease Health","IPv6 Readiness Test","mDNS Service Browser","WMM/DSCP QoS Checker","DNS Dependency Monitor","NTP Time Sync Checker","Captive Portal Dependency Check","LAN Service Map"]],
[121,"Application Quality & Traffic",["Traffic Stress Profile","Bufferbloat Comparator","CDN Path Trace","Edge Affinity Checker","Power-Save Analyzer","Video Call Quality Lab","Streaming Quality Lab","Cloud App Latency Lab","VoIP Quality Monitor","Application Experience Score"]],
[131,"Physical Env. & Fixed Wireless",["Thermal Throttling Monitor","USB 3.x RF Interference Check","Material Attenuation Library","Outdoor-to-Indoor Link Planner","Point-to-Point Link Planner","Point-to-Multipoint Planner","Tower and Mast Checklist","Weather Impact Monitor","Power and UPS Planner","Cable Loss Calculator"]],
[141,"Access, Onboarding & NAC",["Bridge Loop and STP Checker","Layer-2 Roaming Tester","Guest Voucher Manager","BYOD Readiness Checker","Remote Technician Guidance","Onboarding Portal Tester","Device Certificate Onboarding","NAC Policy Simulator","Visitor Access Report","Helpdesk Wireless Playbook"]],
[151,"Measurement Ops & Test Quality",["Test Plan Composer","Synthetic Probes","Calibration QC","Uncertainty Report","Airtime Fairness Test","Band Steering Test","Repeatability Checker","Measurement Audit Trail","Test Server Validator","Quality Gate Report"]],
[161,"Advanced WLAN Policy & Behavior",["BSS Coloring Checker","Spatial Reuse Planner","Roaming Threshold Simulator","Time-Correlation Viewer","Controller HA Monitor","Radio Resource Policy Simulator","SSID Policy Auditor","Client Steering Policy Lab","Airtime Policy Simulator","WLAN Policy Report"]],
[171,"Resilience, Failover & Incidents",["RADIUS Failover Test","DNS Failover Test","DHCP Failover Test","Captive Portal Scale Test","High-Density Association Test","SSID Sprawl Auditor","Controller Outage Exercise","ISP Outage Playbook","Incident Timeline Builder","Resilience Scorecard"]],
[181,"Regulation, Energy & Sustainability",["EIRP Calculator","Wireless Permit Pack","Energy Dashboard","Green Scheduling Planner","OpenRoaming Readiness","Offload Evaluator","Regulatory Domain Checker","Transmit Power Compliance","Carbon Estimate Calculator","E-Waste and Lifecycle Planner"]],
[191,"Ecosystems, Accessibility & Knowledge",["Accessibility Auditor","Multilingual Portal QA","Auto-Documentation Builder","Wireless Knowledge Graph","Procurement Builder","Training Lab","Certification Checklist","Vendor Comparison Matrix","Total Cost of Ownership Calculator","Wireless Improvement Planner"]]
];

/* ---------------- Part II: 201-1200, 50 x 20 matrix ---------------- */
var DOMAINS=["Broadband Access & ISP Edge","Routing & Path Engineering","DNS & Naming Infrastructure","IPv4/IPv6 Operations","Transport Protocol Lab (TCP/QUIC)","Latency, Jitter & Loss Science","Traffic Shaping & QoS","Web Application Experience","Streaming Media Delivery","Online Gaming Connectivity","Video Meetings & Collaboration","Cloud Region & Edge Selection","CDN & Content Delivery","VPN & Secure Tunnel Quality","Proxy & Gateway Diagnostics","Mobile Network Intelligence (4G/5G)","Satellite Internet Systems","Fixed Wireless Access","Ethernet & Physical LAN","Home Router & Gateway","LAN Discovery & Service Reach","Network Security Posture","Threat & Anomaly Monitoring","Privacy & Identity Protection","TLS, Certificates & PKI","API & Developer Endpoint Testing","Email & Messaging Transport","Voice & Real-Time Comms (SIP/RTP)","IoT & Smart-Home Connectivity","Industrial & OT Networking","Automotive & Connected Mobility","Aviation & Airport Connectivity","Maritime & Port Connectivity","Data-Center Fabric & Interconnect","Edge Compute & Distributed Systems","Network Observability & Telemetry","Synthetic Test Orchestration","Measurement Science & Calibration","Global Benchmarking & Scorecards","Outage Intel & Incident Response","Capacity Planning & Forecasting","Energy & Sustainability","Accessibility & User Support","Compliance & Governance","Customer Experience Analytics","Network Automation & Change Ctrl","Test Data & Research Workbench","Public Wi-Fi & Hotspot Ops","Multi-Site Enterprise Operations","Resilience & Disaster Recovery"];
var MODULES=["Inventory Mapper","Configuration Auditor","Reachability Matrix","Setup Readiness Checker","Performance Profiler","Stability Timeline","Failure Signature Classifier","Change Impact Simulator","Capacity Headroom Calculator","Failover Exercise Runner","Compatibility Matrix","Policy Compliance Reporter","Anomaly Baseline Learner","Root-Cause Evidence Pack","Forecast & Trend Model","Alert Rule Designer","Scheduled Health Check","Multi-Site Comparator","API Integration Connector","Executive Summary Generator"];
/* Which standard modules a browser can really do from the visitor's own
   numbers, and which need probes, sensors or a server. The working ones
   are shared parameterized engines, exactly as the PDF audit requires —
   not 1,000 thin pages and not 1,000 separate programs. */
var MODULE_STATUS=[
 {s:"agent",why:"Mapping real devices needs LAN, controller or API access a web page does not have."},
 {s:"agent",why:"Reading live configuration needs a native agent or an authorized management API."},
 {s:"agent",why:"Probing many targets needs a native agent or our own probe servers; browser CORS rules block most of it."},
 {s:"live",e:"setup"},
 {s:"agent",why:"Profiling this domain properly needs its own endpoints, sensors or a native agent — the speed test alone would be a guess."},
 {s:"backend",why:"A stability timeline needs scheduled measurements stored over time in a database."},
 {s:"backend",why:"Classifying failure signatures needs a real incident dataset; rules without data would be invented."},
 {s:"calc",e:"change"},
 {s:"calc",e:"capacity"},
 {s:"agent",why:"Running a failover exercise touches real equipment and needs an agent and permission."},
 {s:"backend",why:"A compatibility matrix needs a maintained vendor and version dataset."},
 {s:"backend",why:"Compliance reporting needs stored configuration and policy data."},
 {s:"calc",e:"anomaly"},
 {s:"live",e:"evidence"},
 {s:"calc",e:"forecast"},
 {s:"live",e:"alert"},
 {s:"backend",why:"Scheduled checks must run when no browser tab is open, so they need a server."},
 {s:"calc",e:"comparator"},
 {s:"backend",why:"API connectors need a backend to hold keys safely and respect rate limits."},
 {s:"live",e:"summary"}
];

var CONSUMER_CATS=[[1201,"Speed & Time Calculators"],[1226,"Gaming Ping & Latency"],[1251,"IP, DNS & Privacy"],[1276,"WiFi QR, Password & Security"],[1301,"Router Login & Setup"],[1326,"ISP & Complaint Tools"],[1351,"Work & Streaming"],[1376,"Developer & IT"],[1401,"Diagnostics & Fixes"],[1426,"Guides & Learning"]];
function consumerCat(id){ var c=CONSUMER_CATS[0][1]; CONSUMER_CATS.forEach(function(p){ if(id>=p[0]) c=p[1]; }); return c; }

/* ---------------- written guides (guide-only entries) ----------------
   Short, specific and honest. A guide is never dressed up as a live
   measurement, and numbers below are rules of thumb, not promises. */
var GUIDES={
18:"Wi-Fi 8 is still being standardised, so nobody can sell you a finished Wi-Fi 8 router today. What is worth doing now: buy Wi-Fi 6 or 7 with gigabit ports, keep firmware updated, and wire the rooms that matter.\n• A bigger package never fixes a weak radio room.\n• Devices matter as much as the router — an old phone caps every new standard.",
133:"Walls are the real speed limit. As a rough guide at 5 GHz, drywall costs a little, brick a lot, and reinforced concrete, mirrors and metal doors can end the signal.\n• 2.4 GHz crosses walls better but is slower and more crowded.\n• One cable to the far room beats any booster placed in a dead room.",
144:"Before personal devices join a work or school network: a separate SSID and VLAN, WPA2/WPA3 with a real password, client isolation where possible, and no access to printers, cameras or servers.\n• Write the rule down before the first device joins.\n• Test from the guest network that private addresses really are unreachable.",
178:"When the internet dies: check the ONT/modem lights first (red LOS means the fibre or provider, not your Wi-Fi), test beside the router, reboot once properly, then call the provider with the time, the light state and a measured result.\n• Do not factory-reset a fibre ONT — it can erase provider settings.\n• One calm evidence pack gets a faster ticket than ten angry calls.",
187:"Wi-Fi power and channels are set by country law, and the router's region setting must match where it is used. Imported routers left on the wrong region can use illegal channels or weaker power than allowed.\n• Set the country correctly in the router page.\n• Never use firmware meant for another region to chase power.",
191:"A usable network page works by keyboard, announces results to screen readers, keeps visible focus, respects reduced motion, and never hides the answer in colour alone.\n• Test at phone width and with the keyboard only.\n• Plain words beside every number help everybody.",
1248:"Most console NAT problems are double NAT or CGNAT, not a missing port. First check whether the console sits behind two routers, then try UPnP only if you understand it, and use the console maker's own current port list — port lists copied around the web go stale.\n• Never put a whole console or PC in a DMZ to fix one game.\n• On CGNAT, port forwarding at home cannot work; ask the provider about a public IP.",
1274:"An IP blacklist listing usually affects sending email, not browsing. If mail bounces, read the bounce message — it names the list — fix the cause first (compromised device, open relay, spam), then request delisting from that list.\n• On a shared or CGNAT address, the listing may be a neighbour's; tell the provider.\n• Paying a random site to 'clean' an IP is a scam pattern.",
1282:"WPA3 is the better lock: it resists offline password guessing far better than WPA2. WPA2-PSK with AES and a long password is still respectable; WEP and TKIP are not.\n• Mixed WPA2/WPA3 mode helps old devices join.\n• The password still matters — at least 14 characters, only for this network.",
1283:"WPS push-button is convenient; WPS PIN has been broken for years. Turn WPS off in the router page and join devices with the password or a QR card instead.\n• If a printer insists on WPS, turn it on for two minutes, then off again.",
1284:"On airport, hotel and café Wi-Fi: prefer your mobile data for banking, check the exact network name with staff, keep the firewall on, and treat every login page as untrusted.\n• HTTPS protects most sites; it does not make a fake network friendly.\n• Turn off auto-join for open networks.",
1285:"Lock a home router down in this order: change the admin password, WPA3 or WPA2-AES with a long Wi-Fi password, WPS off, remote management off, guest network for visitors, firmware updated.\n• The admin password and the Wi-Fi password are different things — change both.",
1286:"Give guests and smart devices their own network name, with client isolation on if the router offers it. They get the internet; they do not get your laptop, printer or cameras.\n• A QR card makes the guest network the easy choice, so nobody asks for the main password.",
1287:"Family DNS filters block known adult and malware domains for the whole home when set in the router. They are a seatbelt, not supervision: apps with their own encrypted DNS can walk around them.\n• Write the old DNS values down before changing anything.\n• Test that school and work sites still open afterwards.",
1288:"Ad-blocking DNS removes many ad and tracker domains before they load. It can also break shopping links, some apps and captive portals.\n• Try it on one device first, then the router.\n• Keep the old DNS values written down so undoing takes one minute.",
1291:"DNS over HTTPS hides which site names you look up from the local network. Modern Chrome, Edge and Firefox can enable it in privacy settings; the provider you choose then sees the lookups instead.\n• It does not hide your IP address and it is not a VPN.",
1292:"WireGuard is usually the fastest modern VPN protocol, OpenVPN the most widely supported, IKEv2 good at surviving network changes on phones.\n• The server's distance and load matter more than the logo.\n• Test here with the VPN off, then on — that is the honest comparison.",
1293:"Smart TVs and gadgets love to phone home. Put them on the guest/IoT network, turn off viewing-data and ad personalisation in their settings, and update their firmware.\n• A device that does not need the internet does not need the Wi-Fi password.",
1294:"An unknown name in the router's device list is often a phone with a private MAC address, a TV or a watch. Compare the list with everything at home, one room at a time.\n• If one device is truly nobody's, change the Wi-Fi password and rejoin your own devices.",
1297:"Hotel and airline login pages should never ask for your email password or card PIN. Join, open a plain website to trigger the portal, and do banking on mobile data instead.\n• A portal that wants you to install an app or certificate is a reason to disconnect.",
1298:"Cloud router apps and ISP portals control your home network from anywhere. Give them a unique password and two-factor authentication, and remove old phones from the account.\n• Local-only admin is safer still, if the router allows it.",
1299:"For big files on the same Wi-Fi, a direct device-to-device transfer beats uploading to a public link. Across the internet, prefer services with end-to-end encryption and expiring links.\n• Whoever has a public link has the file — treat links like passwords.",
1300:"Plain words: AES is the strong encryption, TKIP and WEP are the broken old ones, SAE is WPA3's tougher password handshake, CCMP is WPA2's AES mode, and PMF protects management frames from fake disconnects.\n• If a router offers only WEP or TKIP, the router is the problem.",
1307:"Wi-Fi 5 is fine for a small flat, Wi-Fi 6 handles many devices better, Wi-Fi 7 adds 6 GHz speed that only new devices can use. Walls do not care about the number on the box.\n• Gigabit ports, memory and firmware support matter more than the headline speed.",
1309:"Router lights in plain words: red LOS on fibre means no light from the provider; blinking PON means it is trying to register; red internet with healthy PON is usually an account or provider fault; no Wi-Fi light means the radio is off or scheduled.\n• Photograph the lights before calling support — it saves ten questions.",
1310:"On 2.4 GHz only channels 1, 6 and 11 do not overlap. Anything else argues with two neighbours at once. On 5 GHz, Auto is usually fine.\n• In a crowded building, 20 MHz width on 2.4 GHz is steadier than 40.",
1311:"Wider channels are faster in an empty field and messier in a crowded building. 20 MHz for 2.4 GHz, 80 MHz is the sweet spot for 5 GHz, 160 MHz only where the air is clean and devices support it.",
1312:"Update firmware from inside the router page or the maker's own site, never from a file somebody sent you. Note the current version first, update on stable power, and do not unplug mid-update.\n• A router with no updates for years should be replaced, not trusted.",
1313:"Two routers both doing NAT is double NAT: games complain, port forwarding fails, some calls break. Put the provider box in bridge mode, or your own router in access-point mode — one brain, not two.\n• On fibre ONTs, ask the provider before changing modes.",
1314:"An old router wired by cable and set to access-point mode is a good second Wi-Fi spot. The same box as a wireless repeater repeats a weak signal and halves the airtime.\n• Same network name and password, different channel, cable in the LAN port.",
1315:"For home runs, Cat6 is the sensible buy and Cat6a the future-proof one. Cat5e still does gigabit to 100 m. Flat, unbranded and copper-clad-aluminium cables are where money goes to die.\n• Solid copper, proper twists, and a cable you can test.",
1316:"Concrete homes: a cable is best, MoCA over TV coax is strong, powerline depends on the wiring, and mesh depends on where the nodes can hear each other.\n• Test the far room before buying — coverage problems and package problems look identical from the sofa.",
1317:"Dipole antennas radiate in a doughnut around themselves, so straight up covers the same floor best. For two floors, angle one antenna. Inside a cabinet, no angle saves you.\n• Height and open air beat antenna gymnastics.",
1318:"Fibre usually gives symmetric speed and low ping, cable gives fast download and slower upload, DSL depends on distance from the cabinet, and wireless depends on the tower's mood.\n• Upload speed is where the technologies really part ways.",
1324:"Slow Wi-Fi on Windows or Mac, in order: test beside the router, forget and rejoin the network, update the Wi-Fi driver from the maker, turn off adapter power saving, check a VPN is not silently on, then flush DNS.\n• If the phone is fast in the same chair, the laptop is the suspect.",
1325:"Phones that keep dropping Wi-Fi: turn off Wi-Fi Assist or switch-to-mobile for a test, check private MAC settings if the router filters devices, forget and rejoin, and update the system.\n• A phone that drops only in one room is telling you about coverage, not settings.",
1333:"Fibre wins on ping, upload and evening stability. 4G/5G home internet wins where no cable exists and can be genuinely fast — until the tower gets busy.\n• Judge by the 8 pm test, not the noon test.",
1344:"Switching provider without a gap: order the new line first, test it for a few days including evenings, move the router and devices, only then cancel the old line and return its equipment.\n• Get the total monthly bill with taxes and installation in writing.",
1364:"Stalled Drive, Dropbox or OneDrive sync is usually upload speed, a huge first backup, or the app's own bandwidth limit. Check the limit setting, wire the computer for the first sync, and let it run overnight.\n• A sync that never finishes on a fast line is often one locked or enormous file.",
1365:"Smart TV buffering: wire it if you possibly can, otherwise 5 GHz with a clear path, update the TV, and clear the app cache. TVs have weak Wi-Fi and live behind a big metal-and-glass panel.\n• 4K needs roughly 15-25 Mbps steady — steady is the hard part.",
1366:"YouTube starting at 480p on a fast line is usually the app being cautious, a data-saver setting, or a slow path to that particular server. Set quality manually once and watch whether it holds.\n• If it holds, your line was never the problem.",
1397:"VLAN IDs run 1-4094. A calm home or small-office plan: main, guests, IoT/cameras, management — written down, with the router and switches agreeing.\n• VLANs without firewall rules between them are decoration.",
1398:"RJ45 crimping: T568B is the common order — orange-white, orange, green-white, blue, blue-white, green, brown-white, brown. Both ends the same for a normal patch cable.\n• Untwist as little as possible, and test every cable you make.",
1399:"Fibre connectors: SC is the square push-in, LC the small clip, green APC ends are angled, blue UPC ends are flat. Green and blue must never be forced together.\n• Keep caps on; one fingerprint can cost more light than a kilometre of fibre.",
1400:"CIDR in one breath: /24 is 256 addresses, /25 is 128, /26 is 64, /16 is 65,536, and every step halves or doubles the block. Usable hosts are the block minus network and broadcast, except /31 and /32 special cases.\n• The subnet calculator on this site does the exact maths.",
1413:"When a download kills the game or the call, the fix is queue management — SQM or good QoS — set slightly below your measured speed, not a bigger package.\n• Prioritise calls and games; let downloads have the leftovers.",
1414:"Throttling is hard to prove and easy to imagine. Test at different hours, compare a VPN-on test with VPN-off, and compare services. Evening slowness for everything is usually congestion, not a conspiracy.\n• Evidence with times and numbers beats suspicion when you call.",
1415:"A phone hotspot drains battery and heats up. Use 5 GHz where offered, keep the phone plugged in and cool, set a real password, and turn the hotspot off when done.\n• Tethering by cable is steadier and kinder to the battery.",
1416:"Before load-shedding or a storm: charge the mini-UPS, know how long it really runs the router and ONT, download what the family needs, and keep the provider's number on paper.\n• The ONT needs power too — a live router with a dead ONT is a lamp.",
1417:"Before travel: update the phone, set up the VPN at home where it can be tested, turn off auto-join for open networks, and download maps and boarding passes.\n• Hotel Wi-Fi is for maps and messages, not banking.",
1418:"New home, in order: check which providers really serve the street, order fibre early, plan one cable to the TV/office while rooms are empty, place the router centrally and high, then test every room.\n• The cheapest cable is the one run before the furniture arrives.",
1424:"CGNAT means your provider shares one public IP among many homes. Browsing is fine; port forwarding, some games and home cameras are not.\n• Ask the provider for a public IP, or use a tunnel/VPN with port forwarding — no router setting at home can undo CGNAT.",
1427:"A good download speed depends on the home: 25 Mbps serves one person comfortably, 50-100 Mbps a family with HD and some 4K, and more only helps big downloads and many simultaneous streams.\n• Ping and stability decide how the internet feels; speed decides how long downloads take.",
1428:"Upload is the creator's number: 10 Mbps covers calls and photos, 20-40 Mbps makes video uploads and backups civilised, and symmetric fibre ends the argument.\n• Check upload before buying — it hides in the small print.",
1429:"Ping under 30 ms is excellent, 30-60 good, 60-100 playable, and over 150 ms games and calls feel drunk. Distance sets the floor — no package beats physics.",
1430:"Jitter is ping wobbling. A steady 60 ms beats 20 ms that jumps to 200. Causes: weak Wi-Fi, a busy uplink, interference. Fixes: cable, 5 GHz near the router, QoS/SQM.",
1431:"Packet loss is data that never arrives. Games rubber-band and voices chop at even 1-2%. Test wired beside the router: loss that survives a cable is the line or provider, and worth a ticket with evidence.",
1432:"Slow Wi-Fi is usually one of: distance and walls, 2.4 GHz crowding, an old router, an old device, evening congestion, a VPN, a download eating the uplink, or the package itself.\n• Test beside the router first — that one test splits the list in half.",
1433:"Connected, no internet means the Wi-Fi link works and something beyond it does not: provider fault, ONT light red, wrong DNS, expired account, or a router that needs one proper reboot.\n• Check the modem lights before changing phone settings.",
1434:"2.4 GHz reaches farther and is crowded; 5 GHz is faster and cleaner but hates walls; 6 GHz is fastest and shortest. Near the router choose 5 or 6, far rooms may honestly prefer 2.4.",
1435:"Change the Wi-Fi password in the router page under Wireless settings, for both bands, WPA3 or WPA2-AES, at least 14 characters. The WiFi admin login section on this site opens your own router page by brand.",
1436:"Faster Wi-Fi on a phone: join 5 GHz near the router, remove thick metal cases for a test, update the system, forget dead networks, and test in the room you actually use.\n• An old phone has a radio ceiling no setting can raise.",
1437:"Windows 11: update the Wi-Fi driver from the maker, prefer 5 GHz, turn off adapter power saving, check no VPN or proxy is silently on, and test wired once to see the truth.",
1438:"See who is on your Wi-Fi in the router's device list — the only honest place. Phones with private MACs look unfamiliar, so compare room by room. One true stranger means a new password.",
1439:"Hiding the network name stops nobody serious and makes your own devices shout for it everywhere. A long WPA3/WPA2 password is the real lock; hidden SSID is a curtain.",
1440:"Foil behind a router can reflect a little signal one way and ruin the antenna pattern everywhere else. Moving the router one room or one shelf higher beats every kitchen experiment.",
1441:"The best router spot is central, high, in the open, away from microwaves, mirrors, fish tanks and the TV. The worst is the floor in a corner cabinet — which is where the cable usually is.",
1442:"A modem or ONT talks to the provider; a router shares that connection and makes Wi-Fi. Many boxes are both, which is why resetting the provider's box can erase provider settings.",
1443:"A cheap extender repeats what it hears and halves airtime; mesh costs more and hands devices over cleanly; a cable to a second access point beats both.\n• Never put any of them in the dead room itself.",
1444:"Fibre: best ping, upload and stability. Cable/DSL: depends on distance and node load. 5G home: fast where the tower is quiet, moody where it is not. Judge every option by its evening test.",
1445:"Starlink and satellite: genuinely useful where nothing else exists, with higher ping than fibre, weather moods, and a clear view of the sky required. Games are playable, not perfect.",
1446:"Gaming needs little speed — most games use well under 5 Mbps — and excellent ping, jitter and loss. Downloads and updates are what eat packages.\n• A cable improves games more than doubling the package.",
1447:"Netflix-style 4K needs roughly 15-25 Mbps steady per screen, HD about 5, SD about 3. Two 4K TVs plus a download is where 50 Mbps homes start to argue.",
1448:"Working from home: 25 Mbps down and 10 up covers one person well; two people on video calls with cloud files want 50-100 and, more importantly, low jitter and a router that does not collapse at 8 pm.",
1449:"Lower ping in games: cable first, nearest server region, 5 GHz if wireless, QoS/SQM so downloads cannot queue in front of you, VPN off unless it truly routes better.\n• DNS changes do not lower in-game ping, whatever the video said.",
1450:"DNS is the internet phone book. Cloudflare, Google, Quad9 and OpenDNS are the well-known free resolvers; the fastest from your home is a measurement, not a slogan — the DNS benchmark on this site measures it.",
1451:"A static IP is worth paying for if you host services, need reliable remote access, or must escape CGNAT. For browsing, streaming and most gaming, dynamic is fine.",
1452:"Your public IP is the house address the internet sees; private IPs like 192.168.1.5 are room numbers inside. Thousands of homes reuse the same room numbers safely.",
1453:"IPv4 ran out of addresses; IPv6 is the bigger address book. Good networks run both. If a site breaks only on IPv6, that is a route or DNS fault worth reporting, not a reason to disable it forever.",
1454:"Bufferbloat is ping ballooning while the line is busy, because big queues make calls wait behind downloads. The fix is SQM/good QoS set just below measured speed — this site grades it on every test.",
1455:"QoS decides who goes first when the line is full. Done well, calls and games stay smooth while downloads take the leftovers. Done as a marketing checkbox, it does nothing.",
1456:"Bandwidth is how many lanes the highway has; speed for one download also depends on the server, the route and the traffic. A wide road to a slow server is still a slow download.",
1457:"Download is what arrives, upload is what you send. Old networks were built lopsided; fibre is often symmetric, which is why creators and home workers feel the difference first.",
1458:"Packages sell megabits, downloads show megabytes, and one byte is eight bits. 100 Mbps is at most 12.5 MB/s — that one fact ends most 'my internet is lying' arguments.",
1459:"Orange or red router lights: red LOS is the provider's fibre, red internet is usually account or provider, blinking Wi-Fi is often normal traffic. Photograph the lights, reboot once, then call with evidence.",
1460:"Night slowness is everyone coming home — your street, your tower and your own family at once. Test morning and evening for three days; that log is a complaint a provider can act on.",
1461:"A VPN always costs something: encryption is cheap now, distance is not. A nearby, quiet server keeps most speed; a far, free one can halve it. Test off, then on, and keep both numbers.",
1462:"Incognito hides history from the next person on your device. The network, provider and websites still see the visit. It is a local curtain, not invisibility.",
1463:"A Wi-Fi owner can see which sites are contacted and when, and unencrypted traffic in full. HTTPS hides page content and passwords, not the fact of the visit. Mobile data or a trusted VPN changes who can watch.",
1464:"Banking on public Wi-Fi: prefer mobile data, use the bank's app, never accept certificate warnings, and turn off auto-join. Convenience is not worth a drained account.",
1465:"A far test server lowers speed and raises ping because physics and busy routes get a vote. Compare tests to the same nearby server, at the same hour, before judging a line.",
1466:"Multi-stream tests show what the line can do in total; single-stream shows what one download may really get. Both are honest; they answer different questions, and this site offers both."
};

/* ---------------- honest mapping: entry -> real thing ---------------- */
var MAP={};
function A(id,o){ MAP[id]=o; }
function R(a,b,o){ for(var i=a;i<=b;i++) MAP[i]=o; }
function T(t,note){ return {s:"live",t:t,note:note||""}; }
function C(e,p){ return {s:"calc",e:e,p:p||{}}; }
function L(e,p){ return {s:"live",e:e,p:p||{}}; }
function G(t){ return {s:"guide",t:t||""}; }
function B(why){ return {s:"backend",why:why}; }
function AG(why){ return {s:"agent",why:why}; }
var PING_NOTE="Runs the region ping tool on this site: real HTTPS round trips to regional endpoints. It is an honest latency estimate, not the game company's private server and not ICMP ping.";
var TEST_NOTE="Runs on the speed test at the top of this site, measured on your connection.";
var DB="Needs a database of real, consented measurements with abuse filtering. No ranking is invented here.";
var SRV="Needs our own server or a maintained external dataset, which this static page does not have.";

/* Part I working entries; the rest default to agent-required below */
A(2,G("wifi-channel-advisor")); A(18,G()); A(36,T("wifi-doctor","The Fault Doctor separates Wi-Fi, device and provider faults with measured tests."));
A(40,T("reports")); A(46,T("app-emulation")); A(47,T("gaming-ping",PING_NOTE)); A(48,T("wifi-doctor","Room-by-room measured walk test in the Fault Doctor."));
A(55,C("linkbudget")); A(56,C("fspl")); A(57,C("fresnel")); A(58,C("eirp")); A(62,C("change")); A(63,C("capacity"));
A(72,T("dns-checker","Shows what the browser may honestly share; it does not claim to read your system DNS."));
A(104,C("poe")); A(114,T("ipv6-check")); A(122,T("test",TEST_NOTE)); A(124,T("tls-cdn")); A(126,T("app-emulation"));
A(127,T("test",TEST_NOTE)); A(128,T("ttfb-test")); A(130,T("test",TEST_NOTE)); A(133,G()); A(134,C("linkbudget"));
A(135,C("linkbudget")); A(139,T("load-shedding-ups")); A(140,C("cableloss")); A(144,G()); A(150,T("wifi-doctor"));
A(151,L("testplan")); A(154,T("reports")); A(157,T("history","Repeat tests in this visit, compared honestly with their time window."));
A(163,C("roaming")); A(178,G()); A(179,L("evidence")); A(181,C("eirp")); A(183,C("energy")); A(187,G());
A(189,C("energy")); A(191,G()); A(193,L("summary")); A(199,C("tco")); A(200,L("testplan",{roadmap:true}));
[50,66,68,78,79,83,84,90,91,92,93,99,100,110,143,149,152,160,170,180,194,198].forEach(function(i){ A(i,B(i===99||i===100?DB:SRV)); });

/* 51 · calculators 1201-1225 */
A(1201,C("time",{size:10,speed:100,what:"download"})); A(1202,C("time",{size:5,speed:20,what:"upload"}));
A(1203,C("rate")); A(1204,C("rate")); A(1205,C("time",{size:100,speed:100,what:"game download — edit the size, games change with every patch"}));
A(1206,C("time",{size:30,speed:100,what:"console update — edit the size to the patch on your screen"}));
A(1207,C("time",{size:60,speed:100,what:"4K movie download"})); A(1208,C("time",{size:500,speed:40,what:"first cloud backup upload"}));
A(1209,C("monthly")); A(1210,C("datapack")); A(1211,C("household")); A(1212,C("office")); A(1213,C("cctv"));
A(1214,C("bitrate")); A(1215,C("bitrate",{quality:true})); A(1216,C("appdata",{mbps:3,name:"HD video call"}));
A(1217,C("appdata",{mbps:0.32,name:"high-quality music streaming"})); A(1218,C("appdata",{mbps:5,name:"short-video scrolling"}));
A(1219,C("cap")); A(1220,C("price")); A(1221,C("speedloss")); A(1222,C("cable"));
A(1223,C("time",{size:50,speed:940,what:"local file copy"})); A(1224,C("torrent")); A(1225,C("units"));

/* 52 · gaming 1226-1250 */
R(1226,1239,T("gaming-ping",PING_NOTE));
A(1240,T("app-emulation")); A(1241,T("test",TEST_NOTE)); A(1242,C("wifiethernet")); A(1243,T("dns-benchmark"));
A(1244,T("gaming-ping",PING_NOTE)); A(1245,T("packet-loss")); A(1246,T("latency-monitor"));
A(1247,T("gaming-ping",PING_NOTE)); A(1248,G()); A(1249,B("Needs a maintained set of official status sources; stale or guessed links would send players to the wrong place."));
A(1250,T("test","After a test, the result card and image export are your gaming health certificate."));

/* 53 · lookups 1251-1275 */
A(1251,T("ip-checker")); A(1252,B("ISP and ASN need an IP intelligence dataset; this page shows your IP and country and does not guess the rest."));
A(1253,B("IP geolocation needs a maintained location dataset, and it is approximate even then."));
A(1254,B("A real DNS leak test needs controlled test domains and a server watching the queries. Browsers do not expose your system DNS."));
A(1255,T("webrtc-check")); A(1256,T("ipv6-check")); A(1257,L("ptr"));
A(1258,B(SRV)); A(1259,T("dns-checker")); A(1260,L("emaildns"));
A(1261,T("dns-benchmark","Compares Cloudflare and Google DNS-over-HTTPS from your browser — two real resolvers, not a pretend world map."));
A(1262,T("subnet-calculator")); A(1263,C("vlsm")); A(1264,C("ipconv"));
A(1265,B("Vendor names need the IEEE OUI dataset kept current. The MAC checker on this site validates and decodes a MAC without inventing a maker."));
A(1266,L("macgen")); A(1267,L("iphistory")); A(1268,L("browserinfo")); A(1269,L("httpstatus"));
A(1270,B("Certificate chains are not exposed to web pages; inspecting one needs a server."));
A(1271,T("website-down")); A(1272,B("Tracing redirect chains safely needs a server; browsers hide the hops."));
A(1273,T("port-checker")); A(1274,G()); A(1275,C("mtu"));

/* 54 · QR, password, security 1276-1300 */
A(1276,T("wifi-qr")); A(1277,T("guest-qr-card")); A(1278,T("password-generator")); A(1279,L("passphrase"));
A(1280,T("password-checker")); A(1281,L("ssid")); [1282,1283,1284,1285,1286,1287,1288].forEach(function(i){ A(i,G(i===1285?"wifi-login":"")); });
A(1285,G("wifi-login")); A(1289,T("link-checker")); A(1290,L("hexkey"));
[1291,1292,1293,1294].forEach(function(i){ A(i,G()); }); A(1295,L("ics")); A(1296,L("qrparse"));
[1297,1298,1299,1300].forEach(function(i){ A(i,G()); });

/* 55 · router login and setup 1301-1325 */
A(1301,T("wifi-login")); A(1302,T("wifi-login")); A(1303,T("wifi-login")); A(1304,T("wifi-channel-advisor"));
A(1305,T("router-placement")); A(1306,G("extender-guide")); A(1307,G()); A(1308,L("reboot"));
[1309,1310,1311,1312,1313,1314,1315,1316,1317,1318].forEach(function(i){ A(i,G()); });
A(1319,T("load-shedding-ups")); A(1320,T("wifi-doctor","Router health questions plus measured tests, in the Fault Doctor."));
A(1321,G("wifi-login")); A(1322,L("commands",{kind:"dns"})); A(1323,L("commands",{kind:"reset"}));
A(1324,G()); A(1325,G());

/* 56 · ISP and complaint tools 1326-1350 */
A(1326,B(DB)); A(1327,B(DB)); A(1328,T("wifi-doctor","Measured proof turned into a complaint letter, English or Urdu."));
A(1329,T("test",TEST_NOTE)); A(1330,T("wifi-doctor","Morning and evening diary in the Fault Doctor, this visit."));
A(1331,T("reports")); A(1332,T("plan-check")); A(1333,G()); A(1334,B(DB));
A(1335,B(DB)); A(1336,B(DB)); A(1337,B(DB)); A(1338,T("history","Tests from this visit. Long-term history waits for storage the visitor controls."));
A(1339,T("reports")); A(1340,T("wifi-doctor")); A(1341,B(DB)); A(1342,B(DB)); A(1343,C("refund"));
A(1344,G()); A(1345,L("embed")); A(1346,T("test","CSV and JSON export sit under every measured result."));
A(1347,T("test","Light, dark and auto themes are in the header.")); A(1348,T("mobile-data"));
A(1349,T("test","24 languages plus Roman Urdu are in the header.")); A(1350,T("test","Keyboard focus, live results and Ctrl+K tool search."));

/* 57 · remote work and streaming 1351-1375 */
A(1351,C("readiness",{name:"Zoom HD call and screen share",down:10,up:5,ping:100,jitter:30}));
A(1352,C("readiness",{name:"Microsoft Teams HD call",down:10,up:5,ping:100,jitter:30}));
A(1353,C("readiness",{name:"Google Meet HD call",down:10,up:5,ping:100,jitter:30}));
A(1354,C("readiness",{name:"Netflix-style 4K",down:25,up:2,ping:200,jitter:50}));
A(1355,C("streams")); A(1356,C("readiness",{name:"IPTV HD stream",down:15,up:2,ping:150,jitter:25}));
A(1357,T("exam-class-mode")); A(1358,T("reports")); A(1359,T("guest-qr-card","A measured result card plus a guest Wi-Fi card for the listing."));
A(1360,C("readiness",{name:"remote podcast recording",down:10,up:10,ping:100,jitter:20}));
A(1361,C("readiness",{name:"remote desktop",down:10,up:5,ping:80,jitter:20}));
A(1362,T("reports","Mark the VPN-off test as before, test VPN-on, compare."));
A(1363,C("household",{work:true})); A(1364,G()); A(1365,G()); A(1366,G());
A(1367,C("office",{school:true})); A(1368,C("readiness",{name:"VoIP / WhatsApp call",down:2,up:2,ping:100,jitter:20}));
A(1369,T("latency-monitor")); A(1370,T("test",TEST_NOTE)); A(1371,T("test",TEST_NOTE)); A(1372,C("streams"));
A(1373,L("browserlag")); A(1374,L("mediadevices")); A(1375,T("test",TEST_NOTE));

/* 58 · technical and developer 1376-1400 */
A(1376,T("tls-cdn")); A(1377,T("tls-cdn")); A(1378,T("ttfb-test"));
A(1379,B("A WebSocket echo test needs our own echo server; public demo sockets are not ours to load."));
A(1380,L("browserinfo",{network:true})); A(1381,T("route-limits")); A(1382,C("tcpwindow")); A(1383,C("bdp"));
A(1384,C("fspl")); A(1385,C("fresnel")); A(1386,C("dbm")); A(1387,C("rssi")); A(1388,C("snr"));
A(1389,L("base64")); A(1390,L("urlcodec")); A(1391,L("jwt")); A(1392,L("jsonfmt")); A(1393,C("timestamp"));
A(1394,C("hexconv")); A(1395,L("cron")); A(1396,C("ipv6tool"));
[1397,1398,1399,1400].forEach(function(i){ A(i,G()); });

/* 59 · diagnostics 1401-1425 */
A(1401,T("wifi-doctor","Rule-based and evidence-first — not a free-form AI guess."));
A(1402,T("test",TEST_NOTE)); A(1403,T("test",TEST_NOTE)); A(1404,T("plan-check")); A(1405,T("reports"));
A(1406,T("wifi-doctor")); A(1407,T("wifi-doctor")); A(1408,T("dns-benchmark")); A(1409,L("errorcode"));
A(1410,C("wifi7")); A(1411,C("mesh")); A(1412,T("wifi-doctor","Peak and off-peak diary in the Fault Doctor."));
[1413,1414,1415,1416,1417,1418].forEach(function(i){ A(i,G()); });
A(1419,T("shop-counter")); A(1420,L("myth")); A(1421,G("faq")); A(1422,C("bottleneck"));
A(1423,G("glossary")); A(1424,G()); A(1425,L("sheet"));

/* 60 · education and growth 1426-1500 */
A(1426,G("glossary")); R(1427,1466,G());
A(1467,T("test",TEST_NOTE)); A(1468,C("funrating"));
A(1469,B("Email digests need accounts, a server and consent handling."));
A(1470,T("test","Install and bookmark guidance lives in the menu settings."));
A(1471,B(DB)); A(1472,B(DB)); A(1473,B("A public API needs a backend, keys and rate limits."));
A(1474,T("status")); A(1475,G("method")); A(1476,G("privacy")); A(1477,G("transparency"));
A(1478,B("White-label tests need a backend, accounts and real support."));
A(1479,L("badge")); A(1480,B(DB)); A(1481,B("Voting needs a server, or the counts would be theatre."));
A(1482,G("transparency")); A(1483,L("shortcuts")); A(1484,L("qrlink"));
A(1485,T("test","Dark theme is in the header.")); A(1486,T("test","PDF and image exports sit under every measured result."));
A(1487,T("wifi-doctor","Friend result codes compare two measured tests without accounts."));
A(1488,T("wifi-doctor","Labelled room-by-room tests in the Fault Doctor."));
A(1489,B("A browser extension is a separate product with its own review and updates."));
A(1490,T("tool-catalog","Search, categories and Ctrl+K, all in the tool library."));
A(1491,T("tool-catalog","Recently used tools appear in the tool library, this visit only."));
A(1492,T("tool-catalog","Pin any tool from its detail panel, this visit only."));
A(1493,T("tool-catalog","Calculators run on your device once loaded; live tests still need a connection."));
A(1494,L("markdown")); A(1495,T("test","WhatsApp share card sits under every measured result."));
A(1496,B("Affiliate recommendations need real, current, local offers and clear disclosure — none are invented here."));
A(1497,G("router-guide")); A(1498,G("vpn-guide")); A(1499,T("feedback")); A(1500,T("reports"));

/* Strategic / owner-planning items are not built here at all: they are
   owner planning notes (kept outside the public folder), never
   visitor tools. */

/* ---------------- build the public tool list ----------------
   Working tools only: push() drops anything that is not a live tool,
   a calculator or a guide, so nothing unavailable can reach the UI. */
var ENTRIES=[];
/* UX blueprint: nine public hubs, whatever the detailed source
   category was. Detailed category stays on the entry for related-tool
   closeness; visitors only ever browse these nine. */
var HUBS=["Speed & Latency","WiFi & Router","Gaming & Streaming","IP, DNS & Security",
  "Calculators","Share & QR","ISP & Countries","Guides","Help"];
function hubOf(o){
  var x=(o.title+" "+o.cat).toLowerCase();
  if(/methodology|how this test|keyboard shortcut|changelog|privacy: no|fast, light|test server status|feedback|glossary|accuracy faq|embeddable blog badge/.test(x)) return "Help";
  if(/qr code|qr card|guest.*qr|share card|whatsapp.*share|flex your speed|share challenge|speed test certificate|file transfer|wifi share/.test(x)) return "Share & QR";
  if(/\bisp\b|ptcl|nayatel|stormfiber|package|internet plan|plan checker|plan upgrade|outage|complaint|provider|country|countries|gulf|stc|zain/.test(x)) return "ISP & Countries";
  if(/gaming|\bgame\b|pubg|fortnite|warzone|valorant|cs2|apex|dota|fifa|genshin|league of legends|console|streaming|\bstream\b|4k|zoom|video call|twitch|youtube live|discord|classroom|meeting/.test(x)) return "Gaming & Streaming";
  if(o.s==="calc"&&/calculator|converter|estimator|timer|quiz|sizing|tool$|needs|headroom|budget|splitter|checker/.test(x)
     &&!/subnet|cidr|ipv6|dns|mtu|vpn|channel|wall-loss|generation|bufferbloat grade|sqm/.test(x)) return "Calculators";
  if(/\bdns\b|subnet|cidr|ipv6|ipv4|\bip\b|vpn|password|security|\bmac\b|tls|certificate|proxy|privacy|mtu|\bport\b|email|developer|\bapi\b|wpa|webrtc|blacklist|phishing|firewall/.test(x)) return "IP, DNS & Security";
  if(/speed|ping|latency|jitter|bufferbloat|packet|bandwidth|download|upload|throughput|loaded/.test(x)) return "Speed & Latency";
  if(/router|wi-?fi|channel|mesh|signal|antenna|access point|gateway|modem|extender|placement|dead-zone|radio|ethernet|lan\b|sqm|wall/.test(x)) return "WiFi & Router";
  if(o.s==="calc") return "Calculators";
  if(o.s==="guide") return "Guides";
  return "Speed & Latency";
}
/* Blueprint top-25 priority, mapped to the working entries that carry
   each job here (main-page tools keep their own sections; these are the
   library entries visitors should meet first). Lower = earlier. */
var PRIORITY={1348:1,1246:2,1302:3,36:4,1226:5,1276:6,1241:7,1271:8,1245:9,1201:10,
  1210:11,127:12,126:13,1225:14,1209:15,1507:16,1278:17,1467:18,1495:19,1301:20,
  1450:21,1310:22,178:23,1432:24,1475:25};
function push(o){
  if(o.s!=="live"&&o.s!=="calc"&&o.s!=="guide") return;
  o.hub=hubOf(o); o.pri=PRIORITY[o.id]||999;
  /* search words people really type, Roman Urdu included */
  var kw="";
  if(/router|login/i.test(o.title)) kw+=" ptcl tp-link 192.168.1.1 192.168.0.1 admin password bhool setting";
  if(/ping|latency|jitter|bufferbloat/i.test(o.title)) kw+=" lag delay game sust slow";
  if(/slow|fix|doctor|dead|placement/i.test(o.title)) kw+=" sust slow masla theek fix kamzor";
  if(/qr/i.test(o.title)) kw+=" qr guest mehman password share";
  if(/password/i.test(o.title)) kw+=" password bhool naya strong";
  if(/outage|isp|package|plan/i.test(o.title)) kw+=" ptcl net band package bill complaint shikayat";
  if(o.s==="calc") kw+=" calculator hisaab hisab";
  if(/download/i.test(o.title)) kw+=" download time kitni dair";
  o.hay=(o.title+" "+o.desc+" "+o.cat+" "+o.hub+" "+STATUS[o.s]+kw).toLowerCase();
  ENTRIES.push(o);
}
/* Plain visitor descriptions for the core Wi-Fi tools. */
var CORE_DESC={
2:"Pick a channel width that stays fast without arguing with the neighbours: 20 MHz on crowded 2.4 GHz, 80 MHz for most 5 GHz homes.",
18:"What Wi-Fi 8 will change, why nobody can sell you a finished one yet, and what is worth buying now.",
36:"Find out whether slow speed is your Wi-Fi or the line itself, with measured tests beside the router and in the weak room.",
40:"Turn your measured results into a clear evidence pack your provider cannot brush off.",
46:"Check whether your connection can carry clear Wi-Fi calls: ping, jitter and stability, not just speed.",
47:"Measure gaming latency to regional endpoints and see whether lag is distance, Wi-Fi or a busy line.",
48:"Walk room by room and measure real speed in each one, so dead rooms stop being a guess.",
55:"Work out whether a wireless link will close: transmit power, antenna gain, distance loss and fade margin.",
56:"Signal loss over distance in open air, from frequency and range — the first number in any outdoor link plan.",
57:"How much clear space an outdoor wireless link needs around its path, and where trees and roofs start to hurt.",
58:"Effective radiated power from radio power, cable loss and antenna gain, in dBm and watts.",
62:"Score the risk of a planned network change from people affected, downtime, rollback and timing.",
63:"See how much headroom a connection or network has left, and when growth reaches the safe limit.",
72:"See what your browser reveals about DNS, and how encrypted DNS keeps lookups private.",
104:"Add up cameras, access points and phones against a PoE switch budget before you buy it.",
114:"Check whether your connection really supports IPv6, alongside IPv4.",
122:"Compare ping when the line is idle and when it is busy — the gap is why games lag during downloads.",
124:"See which nearby edge server answers you, and how quickly the secure connection is made.",
126:"Test whether your connection is ready for clear HD video calls and screen sharing.",
127:"Check the speed and stability your line can give films and live streams, HD to 4K.",
128:"Measure how quickly cloud apps and websites start answering from your connection.",
130:"One plain score for how the connection feels in real apps: speed, ping, jitter and delay under load.",
133:"How much signal drywall, brick, concrete, mirrors and metal doors really cost you.",
134:"Plan a link from outdoors into a building: distance, walls and the margin you need left over.",
135:"Plan a point-to-point wireless link between two buildings before buying antennas.",
139:"Size a UPS or mini-UPS so the router and fibre box survive load-shedding.",
140:"Signal lost in antenna cable, by cable type and length — and why short cables win.",
144:"A safe way to let personal phones and laptops onto a work or school network.",
150:"Step-by-step help for the person everyone calls when the Wi-Fi is slow.",
151:"Build a simple test plan: where to measure, at what times, and what to write down.",
154:"Your measured results with their sample counts and spread, so one lucky test cannot mislead you.",
157:"Repeat the test and compare runs from this visit to see whether speed is steady or moody.",
163:"See how roaming thresholds decide when a phone lets go of one access point and joins the next.",
178:"What to check, in order, when the internet dies — and what to tell your provider.",
179:"Build a clear timeline of an outage or fault from your measured numbers.",
181:"Effective radiated power from radio power, cable loss and antenna gain.",
183:"Estimate what routers and access points use in watts, units and money over a month.",
187:"Why the router country setting must match where you live, for legal channels and power.",
189:"Estimate the carbon cost of network gear that runs all day and night.",
191:"What makes a network page usable by keyboard, screen reader and phone — and how to check it.",
193:"Turn healthy, unhealthy and next step into a short written summary you can send.",
199:"The real cost of network gear over its life: buying, power, support and replacement.",
200:"Build a room-by-room plan to make Wi-Fi reliable everywhere, one measured change at a time."};
/* Plain visitor descriptions for the shared network tools. */
var MODULE_DESC={
setup:"Check you are ready before changing anything: goal, owner, baseline, rollback, quiet hour and success test.",
change:"Score the risk of a planned change from people affected, downtime, rollback and timing.",
capacity:"See how much headroom is left, and when growth reaches the safe limit.",
anomaly:"Paste your measurements to find the unusual points against your own baseline.",
evidence:"Turn your measurements into a clear evidence pack you can send to support.",
forecast:"Project your numbers forward from the trend in values you enter.",
alert:"Write warning and critical alert rules for a metric, ready to paste into your monitoring tool.",
comparator:"Compare sites or branches from numbers you enter, ranked best first.",
summary:"Write a short summary: what is healthy, what needs attention, and the next step."};
/* Visitor wording where the source list spoke like a plan, not a tool. */
var CLEAN={
1303:["ISP Modem Login Guide","Fibre ONT and modem admin pages for local and global providers."],
1312:["Router Firmware Update Guide","How to update router firmware safely, from the maker's own page."],
1330:[null,"Compare morning and evening speed tests to spot peak-hour slowdowns."],
1338:[null,"Your speed tests from this visit in one table, with trends."],
1349:["Speed Test in 24 Languages","Urdu, Roman Urdu, Arabic, Spanish, English and more."],
1420:[null,"Does wrapping a router in foil work? A short quiz on what you believe."],
1426:[null,"Plain definitions for networking terms, A to Z."],
1427:[null,"How much download speed homes, gamers and streamers really need."],
1432:[null,"The most common causes of slow Wi-Fi, and how to check each one."],
1433:[null,"Why Wi-Fi can look connected with no internet, and how to fix it."],
1434:["2.4 GHz vs 5 GHz Compared",null],
1454:[null,"Why games and calls lag during downloads, and how to fix it."],
1462:[null,"What incognito mode hides, and what your network can still see."],
1474:["Test Server Status","Check whether the test endpoint answers from your connection right now."],
1475:["How This Test Measures Speed","The exact maths behind download, upload and ping scores."],
1476:["Privacy: No Tracking","What this site does and does not collect about you."],
1477:["Fast, Light Pages","How this site stays quick to load, even on slow connections."],
1479:["Embeddable Blog Badge","A simple badge link for your blog, school or cafe site."],
1482:["Changelog and Tool Updates","What changed in the tools, and when."],
1483:["Keyboard Shortcuts","Ctrl+K search and the other keyboard shortcuts on this site."],
1490:["Network Tools Search","Search all tools and guides from one box."],
1491:[null,"Tools you opened this visit, one tap away."],
1492:["Pin Your Favourite Tools","Pin the tools you use often — no login needed."],
1493:["Calculators on Your Device","Calculators keep working on your device once loaded."],
1497:["Router Buying Guide","What to look for in a Wi-Fi 6 or 7 router, in plain words."],
1498:["VPN Guide","How a VPN affects speed and privacy, and what to check first."],
1499:["Feedback and Bug Report","Tell us when a measurement looks wrong."],
1500:["Internet Health Report Card","One report combining speed, ping, DNS, IP and grade."]};
CORE.forEach(function(c){
  c[2].forEach(function(title,i){
    var id=c[0]+i, m=MAP[id]||AG("Needs radio sensors, router or LAN access, or a native agent. A web page cannot read your airwaves, and this site will not pretend to.");
    push({id:id,key:"#"+id,title:title,cat:c[1],part:"1 · Core Wi-Fi (1–200)",
      desc:CORE_DESC[id]||"",
      s:m.s,e:m.e,t:m.t,p:m.p||{},why:m.why||"",note:m.note||""});
  });
});
DOMAINS.forEach(function(domain,d){
  MODULES.forEach(function(mod,i){
    var id=201+d*20+i, m=MODULE_STATUS[i];
    push({id:id,key:"#"+id,title:domain+" — "+mod,cat:domain,part:"2 · Network Matrix (201–1200)",
      desc:(MODULE_DESC[m.e]||"")+" For "+domain+".",
      s:m.s,e:m.e,t:"",p:{domain:domain,module:mod},why:m.why||"",
      note:m.e?"Works from numbers you enter — nothing is collected automatically.":""});
  });
});
(window.WSP_CATALOG_CONSUMER||[]).forEach(function(r){
  var m=MAP[r[0]]||B(SRV), cl=CLEAN[r[0]]||[];
  push({id:r[0],key:"#"+r[0],title:cl[0]||r[1],desc:cl[1]||r[2],cat:consumerCat(r[0]),part:"3 · Consumer Tools (1201–1500)",
    s:m.s,e:m.e,t:m.t,p:m.p||{},why:m.why||"",note:m.note||""});
});

/* 19 extra working calculators beyond the 1,500 catalog (1501-1519).
   Counted exactly: placed 1,519 = the 1,500 catalog + these 19, all
   nineteen calculator status. They sit in the same library categories
   visitors already know, so hubs, search and Ctrl+K all find them.
   Duplicate check for 1513-1519: a mesh/extender need tool already
   works as #1411, so that engine was upgraded in place (router
   position, single/extender/mesh verdict) and NOT counted again. */
[[1501,"Bufferbloat Grade Calculator","Diagnostics & Fixes","bufferbloatGrade",
  "Grade A+ to F from idle and loaded ping you enter, download and upload separately, with SQM fix steps. A calculator, not a live probe."],
 [1502,"SQM / CAKE Speed Calculator","Router Login & Setup","sqmCalc",
  "Router SQM, CAKE and QoS limits at 85, 90 and 95 percent of measured speed, and which line to try first against bufferbloat."],
 [1503,"WiFi Channel Helper","Router Login & Setup","channelHelper",
  "Least-crowded 2.4 GHz channel 1, 6 or 11, or quiet 5 GHz block with DFS warning, from neighbour channels you can see."],
 [1504,"Simultaneous Streams & Calls Calculator","Work & Streaming","streamsCalc",
  "4K, 1080p, Zoom calls and gaming at the same time: total Mbps needed, headroom and a pass, tight or fail verdict."],
 [1505,"Twitch / YouTube Live Bitrate Calculator","Work & Streaming","liveBitrate",
  "Safe OBS streaming bitrate from measured upload, by resolution and frame rate, using at most about 75 percent of the line."],
 [1506,"Monthly Data-Cap Calculator","Speed & Time Calculators","dataCap",
  "Data cap in GB or TB turned into GB per day, average Mbps, and hours of 1080p and 4K streaming it allows."],
 [1507,"ISP Package Value Checker","ISP & Complaint Tools","ispValue",
  "Price per promised Mbps, percent of promised speed received and upload ratio, with honest wording before any complaint."],
 [1508,"MTU / MSS Calculator","Developer & IT","mtuCalc",
  "IPv4 and IPv6 MSS from MTU, with 1500, PPPoE 1492 and tunnel 1450 presets and a warning not to change it blindly."],
 [1509,"VPN Speed-Loss Calculator","IP, DNS & Privacy","vpnLoss",
  "Percent speed lost and ping added by a VPN, with gaming, streaming and call verdicts from your own two tests."],
 [1510,"Gaming Ping Genre Checker","Gaming Ping & Latency","gamingGenre",
  "Ping, jitter and packet loss judged per genre: tactical FPS, battle royale, MOBA and casual. An honest estimate."],
 [1511,"Embed Widget Generator","Guides & Learning","embedWidget",
  "Copy-paste mini speed or ping widget code with attribution and a preview. Ready to paste into your own page."],
 [1512,"Share Challenge Builder","Guides & Learning","shareChallenge",
  "Router vs Bedroom, ISP Proof, Gaming Ping and 4K Ready share text for WhatsApp, Facebook and X, from your numbers only."],
 [1513,"WiFi Generation Checker","Router Login & Setup","wifiGeneration",
  "Wi-Fi 4, 5, 6, 6E or 7 by band and channel width: realistic Mbps range against the marketing PHY max, and what router and device both need."],
 [1514,"Subnet Splitter","IP, DNS & Privacy","subnetSplitter",
  "Split a CIDR block into equal subnets by subnet count or hosts per subnet, with network, usable range, broadcast and host count."],
 [1515,"CIDR Overlap Checker","IP, DNS & Privacy","cidrOverlap",
  "Do two CIDR blocks overlap? Shared address range, which block sits inside which, and a plain LAN or VPN conflict verdict."],
 [1516,"IPv6 Prefix Calculator","IP, DNS & Privacy","ipv6Prefix",
  "First and last address, exact address count and /64 subnets for any IPv6 prefix, from a /48 delegation to a single /64."],
 [1517,"Reverse DNS Name Generator","IP, DNS & Privacy","reverseDnsName",
  "The in-addr.arpa or ip6.arpa reverse name for an IPv4 or IPv6 address, ready to copy. A name generator, not a live PTR lookup."],
 [1518,"DNS Record Builder and Explainer","IP, DNS & Privacy","dnsRecordBuilder",
  "Build a correct A, AAAA, CNAME, MX, TXT, NS or SRV record line with TTL, plain meaning and the common mistake. No live lookup."],
 [1519,"Wall-Loss Estimator","Router Login & Setup","wallLoss",
  "Estimated Wi-Fi signal loss in dB from distance, wall materials, floors and band, with a speed-impact verdict. An estimate — a browser cannot read dBm."]
].forEach(function(r){
  push({id:r[0],key:"#"+r[0],title:r[1],cat:r[2],part:"5 · Extra Calculators (1501–1519)",
    desc:r[4],s:"calc",e:r[3],t:"",p:{},why:"",
    note:"Works from numbers you enter on this device — no sign-up, nothing sent anywhere."});
});
window.WSP_CATALOG_ENTRIES=ENTRIES;

/* ---------------- shared working engines ----------------
   One honest engine, many catalog presets. Everything computes on the
   visitor's device except the two DNS lookups, which say so. */
function n2(x){ return (Math.round(x*100)/100).toLocaleString("en-US"); }
function humanSecs(s){
  if(!isFinite(s)||s<0) return "—";
  if(s<60) return n2(s)+" seconds";
  if(s<3600) return Math.floor(s/60)+" min "+Math.round(s%60)+" sec";
  if(s<86400) return Math.floor(s/3600)+" h "+Math.round(s%3600/60)+" min";
  return Math.floor(s/86400)+" days "+Math.round(s%86400/3600)+" h";
}
function pos(){ for(var i=0;i<arguments.length;i++) if(!isFinite(arguments[i])||arguments[i]<=0) return false; return true; }
var NEED="Enter positive numbers in every field, then try again.";
function nums(s){ return String(s||"").split(/[\s,;]+/).map(Number).filter(function(x){ return isFinite(x); }); }
function mean(a){ return a.reduce(function(x,y){ return x+y; },0)/a.length; }
function ipInt(s){ var p=String(s||"").trim().split("."); if(p.length!==4) return null;
  var n=0; for(var i=0;i<4;i++){ if(!/^\d{1,3}$/.test(p[i])||+p[i]>255) return null; n=n*256+ +p[i]; } return n; }
function intIp(n){ return [Math.floor(n/16777216)%256,Math.floor(n/65536)%256,Math.floor(n/256)%256,n%256].join("."); }
function parseCidr4(s){
  var m=String(s||"").trim().match(/^([^\s\/]+)\/(\d{1,2})$/); if(!m) return null;
  var ip=ipInt(m[1]), p=parseInt(m[2],10);
  if(ip===null||p<0||p>32) return null;
  var size=Math.pow(2,32-p), net=Math.floor(ip/size)*size;
  return {entered:ip,prefix:p,size:size,network:net,last:net+size-1};
}
function ip6Groups(s){
  s=String(s||"").trim().toLowerCase();
  if(!s||/[\s%]/.test(s)||s.indexOf(":::")>=0) return null;
  if(s.indexOf(".")>=0){ /* embedded IPv4, e.g. ::ffff:192.168.1.1 */
    var cut=s.lastIndexOf(":"), n=cut<0?null:ipInt(s.slice(cut+1));
    if(n===null) return null;
    s=s.slice(0,cut+1)+Math.floor(n/65536).toString(16)+":"+(n%65536).toString(16);
  }
  if((s.match(/::/g)||[]).length>1) return null;
  var groups;
  if(s.indexOf("::")>=0){
    var a=s.split("::"), l=a[0]?a[0].split(":"):[], r=a[1]?a[1].split(":"):[];
    if(l.length+r.length>7) return null;
    groups=l.concat(Array(8-l.length-r.length).fill("0"),r);
  } else groups=s.split(":");
  if(groups.length!==8||groups.some(function(g){ return !/^[0-9a-f]{1,4}$/.test(g); })) return null;
  return groups.map(function(g){ return parseInt(g,16); });
}
function formatIp6(g){
  var best=-1,bestLen=0,cur=-1,curLen=0,i;
  for(i=0;i<8;i++){
    if(g[i]===0){ if(cur<0){ cur=i; curLen=0; } curLen++;
      if(curLen>bestLen){ best=cur; bestLen=curLen; } }
    else { cur=-1; curLen=0; }
  }
  if(bestLen<2) return g.map(function(x){ return x.toString(16); }).join(":");
  var left=g.slice(0,best).map(function(x){ return x.toString(16); }).join(":");
  var right=g.slice(best+bestLen).map(function(x){ return x.toString(16); }).join(":");
  return left+"::"+right;
}
function pow2String(h){
  if(typeof BigInt==="function"){
    var n=BigInt(1); for(var i=0;i<h;i++) n=n*BigInt(2); return n.toString();
  }
  return String(Math.pow(2,h));
}
function commaString(s){ return String(s).replace(/\B(?=(\d{3})+(?!\d))/g,","); }
function scientificString(s){
  s=String(s); if(s.length<7) return "";
  var mant=(s[0]+"."+s.slice(1,3)).replace(/0+$/,"").replace(/\.$/,"");
  return " (about "+mant+" × 10^"+(s.length-1)+")";
}
function randInt(max){ if(!(window.crypto&&crypto.getRandomValues)) throw new Error("secure random unavailable"); var a=new Uint32Array(1),lim=Math.floor(4294967296/max)*max; do{ crypto.getRandomValues(a); }while(a[0]>=lim); return a[0]%max; }
function download(name,text,type){
  var a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([text],{type:type||"text/plain"})); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); },4000);
}
var ENGINES={
time:function(p){ return {btn:"Calculate time",fields:[
  ["size","Size (GB)","number",p.size||10],["speed","Speed (Mbps)","number",p.speed||100],
  ["eff","Real-world efficiency (%)","number",90]],
  run:function(v){ if(!pos(v.size,v.speed,v.eff)) return NEED;
    var ideal=v.size*8000/v.speed, real=ideal*100/Math.min(v.eff,100);
    return humanSecs(real)+" — realistic "+(p.what||"transfer")+"\nIdeal, with zero overhead: "+humanSecs(ideal)+
      ".\n"+n2(v.size)+" GB at "+n2(v.speed)+" Mbps ("+n2(v.speed/8)+" MB/s at best). Servers, Wi-Fi and busy hours all get a vote."; }}; },
rate:function(){ return {btn:"Convert",fields:[["v","Value","number",100],
  ["u","From","select","Mbps",["Kbps","Mbps","Gbps","KB/s","MB/s","GB/s"]]],
  run:function(v){ if(!pos(v.v)) return NEED;
    var f={Kbps:.001,Mbps:1,Gbps:1000,"KB/s":.008,"MB/s":8,"GB/s":8000}[v.u], m=v.v*f;
    return n2(m)+" Mbps  =  "+n2(m/8)+" MB/s\n"+n2(m*1000)+" Kbps · "+n2(m/1000)+" Gbps · "+n2(m*125)+" KB/s\nOne byte is eight bits — that is the whole trick."; }}; },
units:function(){ return {btn:"Convert",fields:[["v","Value","number",1],
  ["u","From","select","GB",["bits","bytes","KB","MB","GB","TB","PB","KiB","MiB","GiB"]]],
  run:function(v){ if(!pos(v.v)) return NEED;
    var f={bits:.125,bytes:1,KB:1e3,MB:1e6,GB:1e9,TB:1e12,PB:1e15,KiB:1024,MiB:1048576,GiB:1073741824}[v.u], b=v.v*f;
    return n2(b)+" bytes\n"+n2(b/1e6)+" MB · "+n2(b/1e9)+" GB · "+n2(b/1e12)+" TB\n"+n2(b/1048576)+" MiB · "+n2(b/1073741824)+" GiB · "+n2(b*8)+" bits"; }}; },
monthly:function(){ return {btn:"Calculate monthly data",fields:[
  ["hd","HD streaming (hours/day)","number",3],["k4","4K streaming (hours/day)","number",1],
  ["calls","Video calls (hours/day)","number",2],["games","Online gaming (hours/day)","number",2],
  ["dl","Big downloads (GB/week)","number",20]],
  run:function(v){ var gb=(v.hd*2.25+v.k4*11+v.calls*1.35+v.games*0.2)*30+v.dl*4.33;
    if(!isFinite(gb)||gb<0) return NEED;
    return "About "+n2(gb)+" GB per month\nRules of thumb used: HD 2.25 GB/h, 4K 11 GB/h, HD calls 1.35 GB/h, gaming play 0.2 GB/h (updates are the downloads line)."; }}; },
datapack:function(){ return {btn:"How long will it last?",fields:[["gb","Data pack (GB)","number",10],
  ["a","Activity","select","HD video",["Music","Social scrolling","HD video","4K video","Video calls","Online gaming"]]],
  run:function(v){ if(!pos(v.gb)) return NEED;
    var r={Music:.14,"Social scrolling":1.5,"HD video":2.25,"4K video":11,"Video calls":1.35,"Online gaming":.2}[v.a];
    return "About "+n2(v.gb/r)+" hours of "+v.a.toLowerCase()+"\nAt roughly "+r+" GB per hour. App quality settings move this a lot."; }}; },
household:function(p){ return {btn:"Recommend a plan",fields:[
  ["people",p.work?"People working / watching at once":"People at home","number",4],
  ["k4","4K screens at once","number",1],["hd","HD screens at once","number",2],
  ["calls","Video calls at once","number",2],["gamers","Gamers at once","number",1]],
  run:function(v){ var need=v.k4*25+v.hd*8+v.calls*6+v.gamers*5+v.people*3;
    if(!isFinite(need)||need<=0) return NEED;
    var plan=[25,50,100,200,300,500,1000].filter(function(x){ return x>=need*1.3; })[0]||1000;
    return plan+" Mbps plan, with headroom\nBusy-hour need about "+n2(need)+" Mbps before headroom. Upload matters too: aim for at least "+Math.max(10,Math.round(plan/5))+" Mbps up. A bigger plan never fixes a dead room."; }}; },
office:function(p){ return {btn:"Size the connection",fields:[
  ["n",p.school?"Learners / seats":"Employees","number",20],["calls","Video calls at once","number",8],
  ["cloud","Cloud-heavy users","number",10]],
  run:function(v){ if(!pos(v.n)) return NEED;
    var down=v.n*3+v.calls*6+v.cloud*5, up=v.calls*5+v.cloud*4+v.n;
    return n2(down*1.4)+" Mbps down · "+n2(up*1.4)+" Mbps up, with headroom\nBefore headroom: "+n2(down)+" / "+n2(up)+" Mbps. One cable per room and good access points matter as much as the line."; }}; },
cctv:function(){ return {btn:"Calculate CCTV load",fields:[["n","Cameras","number",8],
  ["mbps","Bitrate per camera (Mbps)","number",4],["days","Days to keep","number",14]],
  run:function(v){ if(!pos(v.n,v.mbps,v.days)) return NEED;
    return n2(v.n*v.mbps)+" Mbps uplink if every camera streams out\nStorage about "+n2(v.n*v.mbps*86400*v.days/8/1000)+" GB for "+v.days+" days of continuous recording. Motion recording and H.265 cut this hard."; }}; },
bitrate:function(p){ return {btn:p.quality?"Pick my quality":"Recommend bitrate",fields:[
  ["up","Measured upload (Mbps)","number",20],["keep","Headroom to keep (%)","number",30]],
  run:function(v){ if(!pos(v.up)) return NEED;
    var kbps=Math.floor(v.up*1000*(100-Math.min(Math.max(v.keep,0),80))/100);
    var q=kbps>=12000?"4K60 territory":kbps>=6000?"1080p60":kbps>=4500?"1080p30":kbps>=3000?"720p60":kbps>=1500?"720p30":"480p — wire the computer first";
    return kbps.toLocaleString()+" kbps — "+q+"\nStreaming at 100% of upload is how drops are made. Keep the headroom."; }}; },
appdata:function(p){ return {btn:"Calculate data use",fields:[["h","Hours","number",2],
  ["mbps","Stream rate (Mbps)","number",p.mbps||3]],
  run:function(v){ if(!pos(v.h,v.mbps)) return NEED;
    var gb=v.mbps*3600*v.h/8/1000;
    return n2(gb)+" GB for "+n2(v.h)+" hours of "+(p.name||"this")+"\nAbout "+n2(gb/v.h*1000)+" MB per hour at "+n2(v.mbps)+" Mbps. Quality settings move the rate — edit it to match your app."; }}; },
cap:function(){ return {btn:"Calculate overcharge risk",fields:[["cap","Monthly cap (GB)","number",500],
  ["use","Expected use (GB)","number",650],["price","Price per extra GB","number",2]],
  run:function(v){ if(!isFinite(v.cap+v.use+v.price)) return NEED;
    var over=Math.max(0,v.use-v.cap);
    return over?n2(over)+" GB over — about "+n2(over*v.price)+" extra in your currency":"Inside the cap, with "+n2(v.cap-v.use)+" GB to spare"; }}; },
price:function(){ return {btn:"Compare value",fields:[["a","Plan A: price / Mbps (e.g. 3000, 100)","text","3000, 100"],
  ["b","Plan B: price / Mbps","text","4500, 200"]],
  run:function(v){ var a=nums(v.a),b=nums(v.b); if(a.length<2||b.length<2||!pos(a[1],b[1])) return NEED;
    var x=a[0]/a[1],y=b[0]/b[1];
    return (x<y?"Plan A":"Plan B")+" is cheaper per Mbps\nA: "+n2(x)+" per Mbps · B: "+n2(y)+" per Mbps\nMeasured Mbps beats advertised Mbps — test both at 8 pm if you can."; }}; },
speedloss:function(){ return {btn:"Calculate the loss",fields:[["paid","Advertised (Mbps)","number",100],
  ["got","Measured (Mbps)","number",55],["bill","Monthly bill","number",3000]],
  run:function(v){ if(!pos(v.paid,v.bill)) return NEED;
    var pct=Math.max(0,(1-v.got/v.paid)*100);
    return n2(pct)+"% missing — about "+n2(v.bill*pct/100)+" of the monthly bill\nTest wired beside the router before complaining; Wi-Fi in a far room is not the provider's number."; }}; },
cable:function(){ return {btn:"Check the cable",fields:[["c","Cable","select","Cat6",["Cat5e","Cat6","Cat6a","Cat7","Cat8"]],
  ["m","Run length (metres)","number",40]],
  run:function(v){ if(!pos(v.m)) return NEED;
    var t={"Cat5e":v.m<=100?"1 Gbps to 100 m":"over the 100 m Ethernet limit",
      Cat6:v.m<=55?"10 Gbps possible to about 55 m, 1 Gbps to 100 m":v.m<=100?"1 Gbps to 100 m":"over the 100 m Ethernet limit",
      Cat6a:v.m<=100?"10 Gbps to 100 m":"over the 100 m Ethernet limit",
      Cat7:v.m<=100?"10 Gbps to 100 m (shielded, fussy connectors)":"over the 100 m Ethernet limit",
      Cat8:v.m<=30?"25/40 Gbps to 30 m, data-centre territory":"past its 30 m high-speed design"}[v.c];
    return v.c+" at "+n2(v.m)+" m: "+t+"\nSolid copper and good terminations matter more than the printing on the jacket."; }}; },
torrent:function(){ return {btn:"Calculate ratio time",fields:[["size","Downloaded (GB)","number",20],
  ["up","Upload speed (Mbps)","number",20],["ratio","Target ratio","number",1]],
  run:function(v){ if(!pos(v.size,v.up,v.ratio)) return NEED;
    return humanSecs(v.size*v.ratio*8000/v.up)+" of full-speed seeding\nReal swarms rarely take full speed the whole time, so treat this as the floor."; }}; },
wifiethernet:function(){ return {btn:"Compare",fields:[["wj","Wi-Fi jitter (ms)","number",18],
  ["wp","Wi-Fi ping (ms)","number",35],["ep","Wired ping if known (ms, 0 = estimate)","number",0]],
  run:function(v){ if(!pos(v.wp)) return NEED;
    var wired=v.ep>0?v.ep:Math.max(5,v.wp-8);
    return "Cable verdict: ping about "+n2(wired)+" ms, jitter usually under 2 ms\nYour Wi-Fi: "+n2(v.wp)+" ms ping, "+n2(v.wj)+" ms jitter. For games the jitter drop is the prize, not the speed."; }}; },
capacity:function(p){ return {btn:"Calculate headroom",fields:[
  ["now","Current load (any unit)","number",650],["limit","Safe limit (same unit)","number",1000],
  ["growth","Growth per month (%)","number",4]],
  run:function(v){ if(!pos(v.now,v.limit)) return NEED;
    var pct=v.now/v.limit*100, months=v.growth>0&&v.now<v.limit?Math.log(v.limit/v.now)/Math.log(1+v.growth/100):null;
    return n2(pct)+"% used — "+n2(v.limit-v.now)+" units of headroom"+(p.domain?" for "+p.domain:"")+
      (months!=null?"\nAt "+n2(v.growth)+"% monthly growth the safe limit arrives in about "+n2(months)+" months.":v.now>=v.limit?"\nAlready at or past the safe limit.":""); }}; },
change:function(p){ return {btn:"Score the change",fields:[
  ["users","People / sites affected","number",50],["mins","Planned downtime (minutes)","number",30],
  ["back","Rollback tested?","select","No",["Yes","No"]],["peak","In busy hours?","select","No",["Yes","No"]]],
  run:function(v){ var s=Math.min(40,Math.log10(Math.max(1,v.users))*15)+Math.min(30,v.mins/4)+(v.back==="No"?20:0)+(v.peak==="Yes"?15:0);
    s=Math.round(Math.min(100,s));
    return "Change risk "+s+"/100"+(p.domain?" — "+p.domain:"")+"\n"+(s<35?"Calm change. Still write the rollback down.":s<65?"Real risk. Test the rollback and pick a quiet hour.":"High risk. Split it, rehearse it, or move it out of busy hours."); }}; },
setup:function(p){ return {btn:"Score readiness",fields:[
  ["goal","Goal written in one sentence?","select","Yes",["Yes","No"]],
  ["owner","One named owner?","select","Yes",["Yes","No"]],
  ["base","Baseline measured before changes?","select","No",["Yes","No"]],
  ["back","Rollback or undo known?","select","No",["Yes","No"]],
  ["time","Quiet-hour window chosen?","select","No",["Yes","No"]],
  ["proof","Success test defined?","select","No",["Yes","No"]]],
  run:function(v){ var k=["goal","owner","base","back","time","proof"], yes=k.filter(function(x){ return v[x]==="Yes"; }).length;
    return yes+" / 6 ready"+(p.domain?" — "+p.domain:"")+"\n"+(yes===6?"Ready. Measure before, change one thing, measure after.":"Not yet: fix the No answers first. A baseline and a rollback are the two that save weekends."); }}; },
anomaly:function(p){ return {btn:"Find anomalies",fields:[
  ["data","Your measurements, comma separated","textarea","42,45,44,43,46,12,44,45,90,43"]],
  run:function(v){ var a=nums(v.data); if(a.length<4) return "Enter at least four measurements.";
    var m=mean(a), sd=Math.sqrt(mean(a.map(function(x){ return (x-m)*(x-m); })));
    var out=a.map(function(x,i){ return {x:x,i:i+1,z:sd?Math.abs(x-m)/sd:0}; }).filter(function(o){ return o.z>1.5; });
    return "Baseline "+n2(m)+" ± "+n2(sd)+(p.domain?" — "+p.domain:"")+"\n"+
      (out.length?"Unusual points: "+out.map(function(o){ return "#"+o.i+" = "+o.x+" ("+n2(o.z)+"σ)"; }).join(", "):"No point stands out beyond 1.5σ.")+
      "\nYour numbers, your baseline — nothing was collected from the domain itself."; }}; },
forecast:function(p){ return {btn:"Forecast",fields:[
  ["data","Values in time order, comma separated","textarea","100,108,115,121,130,138"],
  ["steps","Steps ahead","number",3]],
  run:function(v){ var a=nums(v.data); if(a.length<3) return "Enter at least three values in time order.";
    var n=a.length,xm=(n-1)/2,ym=mean(a),num=0,den=0;
    a.forEach(function(y,x){ num+=(x-xm)*(y-ym); den+=(x-xm)*(x-xm); });
    var slope=den?num/den:0, b=ym-slope*xm, f=[];
    for(var i=0;i<Math.max(1,Math.min(12,v.steps||3));i++) f.push(n2(b+slope*(n+i)));
    return "Trend "+(slope>=0?"+":"")+n2(slope)+" per step"+(p.domain?" — "+p.domain:"")+"\nNext values if the trend holds: "+f.join(", ")+"\nA straight line through your numbers, not a prophecy."; }}; },
comparator:function(p){ return {btn:"Compare sites",fields:[
  ["data","One site per line: name, value","textarea","Head office, 180\nBranch A, 95\nBranch B, 140"]],
  run:function(v){ var rows=String(v.data).split("\n").map(function(l){ var i=l.lastIndexOf(",");
      return i<0?null:{n:l.slice(0,i).trim(),v:parseFloat(l.slice(i+1))}; }).filter(function(r){ return r&&r.n&&isFinite(r.v); });
    if(rows.length<2) return "Enter at least two lines like: Branch A, 95";
    rows.sort(function(a,b){ return b.v-a.v; });
    return rows.map(function(r,i){ return (i+1)+". "+r.n+" — "+n2(r.v)+" ("+n2(r.v/rows[0].v*100)+"% of best)"; }).join("\n")+
      (p.domain?"\n"+p.domain+", from numbers you entered.":""); }}; },
alert:function(p){ return {btn:"Design the alert",fields:[
  ["metric","Metric name","text","ping ms"],["warn","Warning above","number",80],
  ["crit","Critical above","number",150],["mins","For how many minutes","number",5]],
  run:function(v){ return "ALERT "+(p.domain||"network")+" / "+v.metric+"\nWarning: "+v.metric+" > "+v.warn+" for "+v.mins+" min\nCritical: "+v.metric+" > "+v.crit+" for "+v.mins+" min\nNotify: owner first, escalate after 30 min unacknowledged.\nRule text to paste into your monitoring tool — this page does not watch anything by itself."; }}; },
evidence:function(p){ return {btn:"Build evidence pack",fields:[
  ["what","What is wrong, in one line","text","Evening speed collapses"],
  ["when","When it happens","text","20:00-23:00, three days"],
  ["numbers","Measured numbers","textarea","Morning 96 Mbps, ping 12 ms\nEvening 18 Mbps, ping 140 ms"],
  ["tried","Already tried","text","Wired test beside router, one reboot"]],
  run:function(v){ var txt="EVIDENCE PACK"+(p.domain?" — "+p.domain:"")+"\nDate: "+new Date().toLocaleString()+
      "\nProblem: "+v.what+"\nWhen: "+v.when+"\nMeasurements:\n"+v.numbers+"\nAlready tried: "+v.tried+
      "\nAsk: please check the line / service and reply with a ticket number.";
    download("wifispeedpro-evidence.txt",txt); return txt+"\n\nDownloaded as a text file too."; }}; },
summary:function(p){ return {btn:"Write the summary",fields:[
  ["good","What is healthy","text","Morning speed and ping"],
  ["bad","What is not","text","Evening congestion"],
  ["next","Next step and owner","text","Provider ticket with evidence — owner: me"]],
  run:function(v){ return "Summary"+(p.domain?" — "+p.domain:"")+" ("+new Date().toLocaleDateString()+")\nHealthy: "+v.good+".\nNeeds attention: "+v.bad+".\nNext: "+v.next+"."; }}; },
testplan:function(p){ return {btn:p.roadmap?"Build the plan":"Build the test plan",fields:[
  ["goal","Goal","text",p.roadmap?"Reliable Wi-Fi in every room":"Prove evening speed"],
  ["where","Places / sites, comma separated","text","Router room, bedroom, office"],
  ["when","Times","text","Morning and 20:00"]],
  run:function(v){ var places=String(v.where).split(",").map(function(s){ return s.trim(); }).filter(Boolean);
    var txt=(p.roadmap?"IMPROVEMENT PLAN":"TEST PLAN")+" — "+v.goal+"\nTimes: "+v.when+"\n"+
      places.map(function(s,i){ return (i+1)+". "+s+": speed, ping, jitter, loaded latency. One change at a time, retest after."; }).join("\n")+
      "\nKeep the numbers with their times; a result without a time is an anecdote.";
    download("wifispeedpro-plan.txt",txt); return txt+"\n\nDownloaded as a text file too."; }}; },

ptr:function(){ return {btn:"Look up PTR",fields:[["ip","IPv4 address","text","1.1.1.1"]],
  run:async function(v){ var p=String(v.ip).trim().split(".");
    if(ipInt(v.ip)===null) return "Enter an IPv4 address like 1.1.1.1.";
    var name=p.reverse().join(".")+".in-addr.arpa";
    try{ var r=await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(name)+"&type=PTR",{headers:{accept:"application/dns-json"}});
      var j=await r.json(), a=j.Answer||[];
      return a.length?a.map(function(x){ return x.data; }).join("\n"):"No public PTR record answered. Many addresses honestly have none.";
    }catch(e){ return "The DNS service could not be reached from this connection."; } },
  note:"Only when you tap, the address is sent to Cloudflare DNS-over-HTTPS."}; },
emaildns:function(){ return {btn:"Check SPF and DMARC",fields:[["d","Domain","text","example.com"],
  ["sel","DKIM selector (optional)","text",""]],
  run:async function(v){ var d=String(v.d).trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0];
    if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) return "Enter a domain like example.com.";
    async function txt(name){ var r=await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(name)+"&type=TXT",{headers:{accept:"application/dns-json"}});
      var j=await r.json(); return (j.Answer||[]).map(function(a){ return a.data; }); }
    try{ var spf=(await txt(d)).filter(function(s){ return /v=spf1/i.test(s); });
      var dm=await txt("_dmarc."+d), dk=v.sel?await txt(v.sel+"._domainkey."+d):[];
      return "SPF: "+(spf.join(" ")||"none found")+"\nDMARC: "+(dm.join(" ")||"none found")+
        "\nDKIM: "+(v.sel?(dk.length?"record found for selector "+v.sel:"nothing for that selector"):"add a selector to check DKIM");
    }catch(e){ return "The DNS service could not be reached from this connection."; } },
  note:"Only when you tap, the domain is sent to Cloudflare DNS-over-HTTPS."}; },
vlsm:function(){ return {btn:"Design subnets",fields:[["base","Base network","text","192.168.1.0"],
  ["pre","Base prefix","number",24],["hosts","Hosts needed per subnet, comma separated","text","50, 25, 10, 5"]],
  run:function(v){ var base=ipInt(v.base), hs=nums(v.hosts).filter(function(x){ return x>0; }).sort(function(a,b){ return b-a; });
    if(base===null||!hs.length||v.pre<0||v.pre>30) return NEED;
    var size=Math.pow(2,32-v.pre); base=Math.floor(base/size)*size; var cur=base, out=[];
    for(var i=0;i<hs.length;i++){ var need=hs[i]+2, block=Math.pow(2,Math.ceil(Math.log2(need)));
      if(cur+block>base+size) return "That does not fit in /"+v.pre+". Bigger base network or fewer hosts.";
      out.push(hs[i]+" hosts → "+intIp(cur)+"/"+(32-Math.log2(block))+"  ("+intIp(cur+1)+" – "+intIp(cur+block-2)+", broadcast "+intIp(cur+block-1)+")");
      cur+=block; }
    return out.join("\n")+"\nFree after this: "+(base+size-cur)+" addresses."; }}; },
ipconv:function(){ return {btn:"Convert IP",fields:[["ip","IPv4 address","text","192.168.1.10"]],
  run:function(v){ var n=ipInt(v.ip); if(n===null) return "Enter an IPv4 address like 192.168.1.10.";
    var p=v.ip.trim().split(".").map(Number);
    return "Binary: "+p.map(function(x){ return x.toString(2).padStart(8,"0"); }).join(".")+
      "\nHex: 0x"+n.toString(16).toUpperCase().padStart(8,"0")+"\nDecimal: "+n; }}; },
macgen:function(){ return {btn:"Generate MACs",fields:[["n","How many","number",5]],
  run:function(v){ var out=[]; for(var i=0;i<Math.max(1,Math.min(20,v.n||5));i++){
      var b=[0x02]; for(var j=0;j<5;j++) b.push(randInt(256));
      out.push(b.map(function(x){ return x.toString(16).toUpperCase().padStart(2,"0"); }).join(":")); }
    return out.join("\n")+"\nLocally administered unicast addresses (02…), made on this device for testing."; }}; },
iphistory:function(){ return {btn:"Check my public IP now",fields:[],
  run:async function(){ window.__wspIpLog=window.__wspIpLog||[];
    try{ var m=typeof fetchTrace==="function"?await fetchTrace():{};
      var line=new Date().toLocaleTimeString()+" — "+(m.ip||"not reported")+(m.loc?" ("+m.loc+")":"");
      if(window.__wspIpLog[window.__wspIpLog.length-1]!==line) window.__wspIpLog.push(line);
      return window.__wspIpLog.join("\n")+"\nThis visit only, in this tab. Nothing is stored on the device or a server.";
    }catch(e){ return "The test endpoint could not be reached."; } }}; },
browserinfo:function(p){ return {btn:"Show what the browser shares",fields:[],
  run:function(){ var c=navigator.connection||{};
    var lines=["Browser: "+navigator.userAgent,"Language: "+navigator.language,
      "Screen: "+screen.width+"×"+screen.height+" · window "+innerWidth+"×"+innerHeight,
      "CPU threads reported: "+(navigator.hardwareConcurrency||"not shared"),
      "Touch points: "+(navigator.maxTouchPoints||0),
      "Online: "+(navigator.onLine?"yes":"no")];
    if(p.network||c.effectiveType) lines.push("Network hint: "+(c.effectiveType||"not shared")+
      (c.downlink?" · about "+c.downlink+" Mbps (browser estimate)":"")+(c.rtt!=null?" · RTT hint "+c.rtt+" ms":"")+
      (c.saveData?" · data saver on":""));
    return lines.join("\n")+"\nHints are hints. The speed test is the measurement."; }}; },
httpstatus:function(){ return {btn:"Explain the code",fields:[["c","HTTP status code","number",404]],
  run:function(v){ var m={200:"OK — it worked.",201:"Created.",204:"No content — worked, nothing to show.",
    301:"Moved permanently.",302:"Found — temporary redirect.",304:"Not modified — use the cache.",
    400:"Bad request — the request itself is malformed.",401:"Unauthorised — log in first.",
    403:"Forbidden — understood, refused.",404:"Not found — no such page here.",
    408:"Request timeout.",429:"Too many requests — slow down.",500:"Server error — their bug, not your Wi-Fi.",
    502:"Bad gateway — a server behind the server failed.",503:"Service unavailable — overloaded or maintaining.",
    504:"Gateway timeout — the back server took too long."};
    return m[v.c]||(v.c>=100&&v.c<200?"1xx: informational.":v.c<300?"2xx: success.":v.c<400?"3xx: redirect.":v.c<500?"4xx: the request has a problem.":v.c<600?"5xx: the server has a problem.":"That is not an HTTP status code."); }}; },
mtu:function(){ return {btn:"Calculate MTU",fields:[["kind","Connection","select","Fibre / Ethernet",["Fibre / Ethernet","PPPoE DSL","VPN over PPPoE","WireGuard","OpenVPN"]]],
  run:function(v){ var m={"Fibre / Ethernet":[1500,"the normal Ethernet MTU; leave it alone"],
    "PPPoE DSL":[1492,"1500 minus 8 bytes of PPPoE overhead"],
    "VPN over PPPoE":[1400,"a safe starting point when tunnels stack"],
    WireGuard:[1420,"WireGuard's usual default on Ethernet"],
    OpenVPN:[1400,"a safe starting point; test before trusting"]}[v.kind];
    return "MTU "+m[0]+" — "+m[1]+".\nMSS is usually MTU minus 40. A browser cannot measure path MTU; wrong MTU shows as some sites loading and others hanging."; }}; },
passphrase:function(){ return {btn:"Make a passphrase",fields:[["n","Words","number",4]],
  run:function(v){ var w="river mango copper lantern velvet harbour marble cedar falcon garden silver thunder willow bazaar comet jasmine granite meadow onyx pepper quartz rocket saffron temple umbrella valley walnut yellow zephyr anchor breeze canyon dolphin ember forest glacier horizon island jungle kettle lagoon magnet needle ocean palace quiver rainbow saddle tundra urban violet wagon xenon yard zebra".split(" ");
    var out=[]; for(var i=0;i<Math.max(3,Math.min(8,v.n||4));i++) out.push(w[randInt(w.length)]);
    return out.join("-")+"-"+(10+randInt(90))+"\nMade on this device with secure randomness. Long and only for this network beats clever and reused."; }}; },
ssid:function(){ return {btn:"Suggest Wi-Fi names",fields:[["kind","Style","select","Home",["Home","Gaming","Office","Funny"]]],
  run:function(v){ var m={Home:["The Burrow","Home Sweet Signal","Chai and WiFi","Full Bars House","The Quiet Router"],
    Gaming:["Low Ping Legends","No Lag Zone","Respawn Point","Headshot Hotel","AFK Headquarters"],
    Office:["Office Main","Team Network","Meeting Room WiFi","Work — Staff","Work — Guests"],
    Funny:["Pretty Fly for a WiFi","It Hurts When IP","LAN Before Time","Tell My WiFi Love Her","Drop It Like Its Hotspot"]}[v.kind];
    return m.join("\n")+"\nNever put your address, flat number or router model in the name."; }}; },
hexkey:function(){ return {btn:"Generate 64-character hex key",fields:[],
  run:function(){ var a=new Uint8Array(32); crypto.getRandomValues(a);
    return Array.prototype.map.call(a,function(x){ return x.toString(16).padStart(2,"0"); }).join("")+
      "\nMade on this device. Treat it like the password it is."; }}; },
ics:function(){ return {btn:"Download calendar reminder",fields:[["months","Remind me in (months)","number",6]],
  run:function(v){ var d=new Date(); d.setMonth(d.getMonth()+Math.max(1,v.months||6));
    function z(x){ return x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z"; }
    download("wifi-password-reminder.ics","BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//WiFiSpeedPro//EN\r\nBEGIN:VEVENT\r\nUID:"+Date.now()+"@wifispeedpro\r\nDTSTAMP:"+z(new Date())+"\r\nDTSTART:"+z(d)+"\r\nSUMMARY:Change the Wi-Fi password and check router firmware\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n","text/calendar");
    return "Reminder downloaded for "+d.toLocaleDateString()+". Open it to add it to your calendar."; }}; },
qrparse:function(){ return {btn:"Read the QR text",fields:[["t","Paste the scanned WIFI: text","textarea","WIFI:T:WPA;S:HomeNet;P:example-password;;"]],
  run:function(v){ var s=String(v.t||""); if(!/^WIFI:/i.test(s)) return "That does not look like a Wi-Fi QR payload. It should start with WIFI:";
    function f(k){ var m=s.match(new RegExp(k+":((?:\\\\.|[^;])*)")); return m?m[1].replace(/\\(.)/g,"$1"):""; }
    return "Network: "+(f("S")||"—")+"\nSecurity: "+(f("T")||"—")+"\nPassword: "+(f("P")||"(open network)")+
      (f("H")?"\nHidden: "+f("H"):"")+"\nRead on this device. A QR code contains the password — treat its photo as the password."; },
  note:"Camera scanning depends on device permission; pasting the scanned text always works."}; },
reboot:function(){ return {btn:"Start 30-second countdown",fields:[],
  run:function(v,out){ var left=30; clearInterval(window.__wspReboot);
    function tick(){ out.textContent=left>0?"Power off. Wait "+left+" seconds… (unplug the router, keep the fibre ONT rules in mind)":
      "Plug it back in. Give it 3-5 minutes, then test beside the router before judging anything.";
      if(left--<=0) clearInterval(window.__wspReboot); }
    tick(); window.__wspReboot=setInterval(tick,1000); return null; }}; },
commands:function(p){ return {btn:"Show the commands",fields:[["os","System","select","Windows",["Windows","macOS","Linux","Chrome"]]],
  run:function(v){ var dns={Windows:"ipconfig /flushdns",macOS:"sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder",
      Linux:"sudo resolvectl flush-caches",Chrome:"Open chrome://net-internals/#dns and choose Clear host cache"};
    var reset={Windows:"ipconfig /release\nipconfig /renew\nipconfig /flushdns\nnetsh winsock reset   (then restart)",
      macOS:"Renew DHCP in Wi-Fi settings → Details → TCP/IP. Restart before deeper surgery.",
      Linux:"sudo systemctl restart NetworkManager",
      Chrome:"Chrome cannot reset the system network. Use the operating system commands."};
    return (p.kind==="dns"?dns:reset)[v.os]+"\nCopy exactly. A network reset can forget saved Wi-Fi networks."; }}; },
refund:function(){ return {btn:"Estimate the refund",fields:[["bill","Monthly bill","number",3000],
  ["days","Days down or unusable","number",4]],
  run:function(v){ if(!pos(v.bill,v.days)) return NEED;
    return "About "+n2(v.bill/30*v.days)+" in your currency, pro-rated\nProviders decide by their contract, not by this page. Dated evidence makes the conversation shorter."; }}; },
embed:function(){ return {btn:"Make the embed snippet",fields:[["h","Height (px)","number",420]],
  run:function(v){ return '<iframe src="https://wifispeedpro.com/embed/speed-test/" title="WiFiSpeedPro speed test" loading="lazy" style="width:100%;height:'+Math.max(320,v.h||420)+'px;border:0" referrerpolicy="no-referrer"></iframe>\nUse it after the domain is live. One honest widget, no hidden tracking.'; }}; },
readiness:function(p){ return {btn:"Check readiness",fields:[
  ["down","Measured download (Mbps)","number",50],["up","Measured upload (Mbps)","number",20],
  ["ping","Ping (ms)","number",25],["jitter","Jitter (ms)","number",5]],
  run:function(v){ var rows=[["Download",v.down>=p.down,n2(v.down)+" / "+p.down+" Mbps"],
      ["Upload",v.up>=p.up,n2(v.up)+" / "+p.up+" Mbps"],["Ping",v.ping<=p.ping,n2(v.ping)+" / under "+p.ping+" ms"],
      ["Jitter",v.jitter<=p.jitter,n2(v.jitter)+" / under "+p.jitter+" ms"]];
    var ok=rows.every(function(r){ return r[1]; });
    return (ok?"Ready for ":"Not yet ready for ")+(p.name||"this")+"\n"+
      rows.map(function(r){ return (r[1]?"✓ ":"✗ ")+r[0]+": "+r[2]; }).join("\n")+
      "\nUse measured numbers from the test at the top, in the room and hour that matter."; }}; },
streams:function(){ return {btn:"Count the screens",fields:[["down","Measured download (Mbps)","number",100]] ,
  run:function(v){ if(!pos(v.down)) return NEED; var u=v.down*.8;
    return Math.floor(u/25)+" × 4K screens, or "+Math.floor(u/8)+" × HD screens\nCounted at 80% of measured speed, because a line at 100% is a queue, not a cinema."; }}; },
browserlag:function(){ return {btn:"Check this browser",fields:[],
  run:function(){ var m=performance.memory, t0=performance.now(), x=0;
    for(var i=0;i<2000000;i++) x+=Math.sqrt(i);
    return "Small CPU task: "+n2(performance.now()-t0)+" ms"+(m?"\nJS heap used: "+n2(m.usedJSHeapSize/1048576)+" MB of "+n2(m.jsHeapSizeLimit/1048576)+" MB":"\nThis browser does not share memory numbers.")+
      "\nIf pages feel slow but the speed test is fast and this task is slow, the device or its tabs are the suspect. ("+Math.round(x)+")"; }}; },
mediadevices:function(){ return {btn:"Check camera and microphone",fields:[],
  run:async function(){ if(!navigator.mediaDevices||!navigator.mediaDevices.enumerateDevices)
      return "This browser does not expose media devices to pages.";
    try{ var d=await navigator.mediaDevices.enumerateDevices();
      var c=d.filter(function(x){ return x.kind==="videoinput"; }).length,
          m=d.filter(function(x){ return x.kind==="audioinput"; }).length;
      return "Cameras seen: "+c+"\nMicrophones seen: "+m+"\nNames stay hidden until you grant permission in a real call — this check asks for neither camera nor microphone access.";
    }catch(e){ return "The browser refused the device list."; } }}; },

tcpwindow:function(){ return {btn:"Calculate throughput",fields:[["kb","TCP window (KB)","number",256],
  ["rtt","Round-trip time (ms)","number",40]],
  run:function(v){ if(!pos(v.kb,v.rtt)) return NEED;
    return n2(v.kb*8/v.rtt*1000/1000)+" Mbps maximum for one stream\nWindow ÷ round-trip time. This is why one download to a far server can be slow on a fast line, and why multi-stream tests exist."; }}; },
bdp:function(){ return {btn:"Calculate BDP",fields:[["mbps","Bandwidth (Mbps)","number",1000],
  ["rtt","Round-trip time (ms)","number",40]],
  run:function(v){ if(!pos(v.mbps,v.rtt)) return NEED;
    var mb=v.mbps*v.rtt/1000/8;
    return n2(mb)+" MB in flight ("+n2(mb*8)+" Mbit)\nBuffers and windows smaller than this cannot fill the path."; }}; },
fspl:function(){ return {btn:"Calculate path loss",fields:[["km","Distance (km)","number",2],
  ["ghz","Frequency (GHz)","number",5]],
  run:function(v){ if(!pos(v.km,v.ghz)) return NEED;
    return n2(92.45+20*Math.log10(v.km)+20*Math.log10(v.ghz))+" dB free-space path loss\nClear air, clear view. Walls, trees and rain add their own bill."; }}; },
fresnel:function(){ return {btn:"Calculate Fresnel zone",fields:[["km","Link distance (km)","number",5],
  ["ghz","Frequency (GHz)","number",5]],
  run:function(v){ if(!pos(v.km,v.ghz)) return NEED;
    var r=8.656*Math.sqrt(v.km/v.ghz);
    return "First Fresnel radius about "+n2(r)+" m at the midpoint\nKeep at least 60% of it clear ("+n2(r*.6)+" m) or the link will fade mysteriously."; }}; },
linkbudget:function(){ return {btn:"Calculate link budget",fields:[["tx","Transmit power (dBm)","number",20],
  ["g1","Antenna gain A (dBi)","number",14],["g2","Antenna gain B (dBi)","number",14],
  ["km","Distance (km)","number",3],["ghz","Frequency (GHz)","number",5],
  ["loss","Cable and other losses (dB)","number",3],["sens","Receiver sensitivity (dBm)","number",-85]],
  run:function(v){ if(!pos(v.km,v.ghz)) return NEED;
    var fs=92.45+20*Math.log10(v.km)+20*Math.log10(v.ghz), rx=v.tx+v.g1+v.g2-fs-v.loss;
    return "Received about "+n2(rx)+" dBm · fade margin "+n2(rx-v.sens)+" dB\nPath loss "+n2(fs)+" dB. Under 10 dB of margin is a link that works until weather or leaves arrive."; }}; },
eirp:function(){ return {btn:"Calculate EIRP",fields:[["tx","Transmit power (dBm)","number",20],
  ["g","Antenna gain (dBi)","number",9],["loss","Cable loss (dB)","number",2]],
  run:function(v){ var e=v.tx+v.g-v.loss;
    return n2(e)+" dBm EIRP ("+n2(Math.pow(10,e/10))+" mW)\nCompare with your country's legal limit for the band — the router region setting exists for this."; }}; },
dbm:function(){ return {btn:"Convert",fields:[["d","Power (dBm)","number",20]],
  run:function(v){ if(!isFinite(v.d)) return NEED;
    return n2(Math.pow(10,v.d/10))+" mW  ("+n2(Math.pow(10,(v.d-30)/10))+" W)\nEvery 3 dB doubles the power; every 10 dB multiplies it by ten."; }}; },
rssi:function(){ return {btn:"Rate the signal",fields:[["d","Signal (dBm, e.g. -65)","number",-65]],
  run:function(v){ var d=v.d, q=d>=-50?"excellent":d>=-60?"very good":d>=-67?"good for calls and video":d>=-70?"usable, thin margin":d>=-80?"weak — expect drops":"very weak";
    return d+" dBm — "+q+"\nRough quality "+Math.max(0,Math.min(100,Math.round((d+100)*2)))+"%. Signal strength is not speed; noise and crowding vote too."; }}; },
snr:function(){ return {btn:"Calculate SNR",fields:[["s","Signal (dBm)","number",-60],
  ["n","Noise floor (dBm)","number",-95]],
  run:function(v){ var x=v.s-v.n;
    return x+" dB signal-to-noise\n"+(x>=30?"Clean air.":x>=20?"Workable.":x>=10?"Noisy — slower, fussier Wi-Fi.":"The noise is winning; move channel, band or router."); }}; },
poe:function(){ return {btn:"Plan the PoE budget",fields:[["budget","Switch PoE budget (W)","number",240],
  ["n","Devices","number",12],["w","Watts per device","number",13]],
  run:function(v){ if(!pos(v.budget,v.n,v.w)) return NEED; var use=v.n*v.w;
    return n2(use)+" W needed of "+n2(v.budget)+" W — "+(use<=v.budget*.85?"comfortable":use<=v.budget?"tight, no room for a cold morning or a new camera":"over budget")+
      "\nKeep 15% spare; cable length and heaters in cameras spend real watts."; }}; },
cableloss:function(){ return {btn:"Estimate cable loss",fields:[["m","Coax length (metres)","number",10],
  ["per","Loss per metre at your frequency (dB)","number",0.5],["conn","Connectors","number",2]],
  run:function(v){ if(!pos(v.m)) return NEED;
    return n2(v.m*v.per+v.conn*.5)+" dB lost in cable and connectors\nAt Wi-Fi frequencies, long thin coax eats the antenna's gain. Short and thick wins."; }}; },
energy:function(){ return {btn:"Calculate energy",fields:[["w","Power (watts)","number",12],
  ["h","Hours per day","number",24],["n","Devices","number",3],["price","Price per kWh","number",60]],
  run:function(v){ if(!pos(v.w,v.h,v.n)) return NEED; var kwh=v.w*v.h*v.n*365/1000;
    return n2(kwh)+" kWh per year — about "+n2(kwh*v.price)+" in your currency\nRoughly "+n2(kwh*.45)+" kg CO₂ at a middling grid intensity. Your grid decides the real number."; }}; },
tco:function(){ return {btn:"Calculate total cost",fields:[["buy","Hardware cost","number",150000],
  ["yr","Yearly licences and support","number",30000],["power","Yearly power cost","number",12000],
  ["years","Years","number",5]],
  run:function(v){ if(!pos(v.years)) return NEED;
    return n2(v.buy+(v.yr+v.power)*v.years)+" total over "+v.years+" years\nThe box is the cheap part. Licences, power and the person who fixes it are the subscription."; }}; },
roaming:function(){ return {btn:"Simulate thresholds",fields:[["now","Current AP signal (dBm)","number",-72],
  ["next","Next AP signal (dBm)","number",-62]],
  run:function(v){ var d=v.next-v.now;
    return (v.now<=-70&&d>=8?"A healthy client should roam now.":d<8?"Too close to call — most clients stay put under an 8 dB difference.":"The current AP is still strong enough that sticky behaviour is normal.")+
      "\nClients decide roaming, not controllers. 802.11k/v/r helps them decide sooner."; }}; },
base64:function(){ return {btn:"Encode / decode",fields:[["t","Text or Base64","textarea","WiFiSpeedPro"],
  ["m","Mode","select","Encode",["Encode","Decode"]]],
  run:function(v){ try{ return v.m==="Encode"?btoa(unescape(encodeURIComponent(v.t))):decodeURIComponent(escape(atob(String(v.t).trim())));
    }catch(e){ return "That could not be "+v.m.toLowerCase()+"d. Check the text."; } }}; },
urlcodec:function(){ return {btn:"Encode / decode URL",fields:[["t","Text or URL part","textarea","wifi speed test & ping"],
  ["m","Mode","select","Encode",["Encode","Decode"]]],
  run:function(v){ try{ return v.m==="Encode"?encodeURIComponent(v.t):decodeURIComponent(v.t); }
    catch(e){ return "That is not valid URL encoding."; } }}; },
jwt:function(){ return {btn:"Decode locally",fields:[["t","JWT (stays on this device)","textarea",""]],
  run:function(v){ var p=String(v.t).trim().split("."); if(p.length<2) return "Paste a JWT with at least two dot-separated parts.";
    function dec(s){ s=s.replace(/-/g,"+").replace(/_/g,"/"); while(s.length%4)s+="=";
      return JSON.stringify(JSON.parse(decodeURIComponent(escape(atob(s)))),null,2); }
    try{ return "Header:\n"+dec(p[0])+"\n\nPayload:\n"+dec(p[1])+"\n\nDecoded here only. Decoding is not verifying — and a real token is a password, so mind where you paste it."; }
    catch(e){ return "That token could not be decoded."; } }}; },
jsonfmt:function(){ return {btn:"Format and validate",fields:[["t","JSON","textarea",'{"down":96,"ping":12}']],
  run:function(v){ try{ return JSON.stringify(JSON.parse(v.t),null,2); }
    catch(e){ return "Invalid JSON: "+e.message; } }}; },
timestamp:function(){ return {btn:"Convert timestamp",fields:[["t","Unix seconds, or a date","text",""]],
  run:function(v){ var s=String(v.t||"").trim();
    if(!s) return "Now: "+Math.floor(Date.now()/1000)+" (Unix seconds)\n"+new Date().toString();
    if(/^\d{9,13}$/.test(s)){ var d=new Date(s.length>11?+s:+s*1000); return d.toString()+"\nUTC: "+d.toISOString(); }
    var d2=new Date(s); return isNaN(d2)?"That date could not be read.":"Unix seconds: "+Math.floor(d2.getTime()/1000)+"\n"+d2.toISOString(); }}; },
hexconv:function(){ return {btn:"Convert",fields:[["t","Value (255, 0xFF or 0b11111111)","text","255"]],
  run:function(v){ var s=String(v.t).trim(), n=/^0x/i.test(s)?parseInt(s,16):/^0b/i.test(s)?parseInt(s.slice(2),2):parseInt(s,10);
    if(!isFinite(n)) return "Enter a number like 255, 0xFF or 0b11111111.";
    return "Decimal "+n+"\nHex 0x"+n.toString(16).toUpperCase()+"\nBinary "+n.toString(2)+"\nOctal "+n.toString(8); }}; },
cron:function(){ return {btn:"Explain the schedule",fields:[["t","Cron expression","text","0 20 * * *"]],
  run:function(v){ var p=String(v.t).trim().split(/\s+/); if(p.length!==5) return "A classic cron line has five fields: minute hour day-of-month month day-of-week.";
    function f(x,name){ return x==="*"?"every "+name:/^\*\/\d+$/.test(x)?"every "+x.slice(2)+" "+name+"s":name+" "+x; }
    return "Runs at "+f(p[0],"minute")+", "+f(p[1],"hour")+", "+f(p[2],"day of month")+", "+f(p[3],"month")+", "+f(p[4],"day of week")+
      ".\nExample: 0 20 * * * is 8 pm daily — the honest hour to test a home line."; }}; },
ipv6tool:function(){ return {btn:"Compress / expand",fields:[["t","IPv6 address","text","2001:0db8:0000:0000:0000:ff00:0042:8329"]],
  run:function(v){ var g=ip6Groups(v.t);
    if(!g) return "That is not a valid IPv6 address. Eight groups of hex, and :: may appear only once — for example 2001:db8::1.";
    return "Expanded: "+g.map(function(x){ return x.toString(16).padStart(4,"0"); }).join(":")+
      "\nCompressed: "+formatIp6(g); }}; },
errorcode:function(){ return {btn:"Explain the error",fields:[["t","Error code","text","DNS_PROBE_FINISHED_NXDOMAIN"]],
  run:function(v){ var s=String(v.t).toUpperCase();
    var m=[["NXDOMAIN","DNS says that name does not exist. Check spelling first, then DNS settings, then whether the site itself is gone."],
      ["ERR_CONNECTION_RESET","The connection was cut mid-conversation: VPN, firewall, provider filtering or a dying router. Test without the VPN."],
      ["ERR_CONNECTION_TIMED_OUT","No answer at all. Wrong address, dead server, or a firewall dropping packets."],
      ["ERR_NAME_NOT_RESOLVED","DNS could not answer. Flush DNS, try another resolver, check the router's DNS values."],
      ["ERR_CERT","A certificate problem. Check the device clock first; never click through it for banking."],
      ["ERR_INTERNET_DISCONNECTED","The device itself has no connection. Wi-Fi, cable, aeroplane mode — in that order."],
      ["502","Bad gateway: a server behind the server failed. Their fault, not your Wi-Fi."],
      ["504","Gateway timeout: their back server took too long."],
      ["LOS","Loss of signal on fibre. Red LOS means the provider's light is not arriving — call them."]];
    var hit=m.filter(function(x){ return s.indexOf(x[0])>=0; })[0];
    return hit?hit[1]:"Not in this small honest dictionary. Copy the exact code, test another site and another network — that splits device, Wi-Fi and server faults."; }}; },
wifi7:function(){ return {btn:"Check the value",fields:[["plan","Package (Mbps)","number",200],
  ["dev","Wi-Fi 7 devices you own","number",1],["rooms","Rooms with weak signal","number",2]],
  run:function(v){ if(v.rooms>0) return "Fix coverage first. Wi-Fi 7 does not cross concrete better than Wi-Fi 6; a cable or mesh node in the weak rooms is the upgrade.";
    if(v.dev===0) return "No Wi-Fi 7 devices, no Wi-Fi 7 benefit. Buy it only if the price is close to good Wi-Fi 6.";
    return v.plan>=500?"Worth considering: fast line, capable devices, clean coverage.":"A good Wi-Fi 6 router will feel identical on this package. Spend the difference on a cable run."; }}; },
mesh:function(){ return {btn:"Estimate nodes",
  note:"Estimate only: coverage per box is a rule of thumb, and a browser cannot see your walls. Measure the weak rooms here before buying anything.",
  fields:[["sq","Home size (sq ft)","number",2200],
  ["floors","Floors","number",2],["walls","Walls","select","Brick / concrete",["Light / drywall","Brick / concrete"]],
  ["where","Router position","select","Centre of the home",["Centre of the home","Corner / one end","Inside a cabinet / behind the TV"]]],
  info:{what:"One router, a cheap extender and a mesh set solve different sizes of the same problem. This turns home area, floors, wall type and where the router really sits into the smallest honest answer, instead of selling everybody three nodes.",
    how:"Use the whole home's floor area, not one room. The worked example — 2,200 sq ft, two floors, brick or concrete, router in the centre — lands on three mesh nodes. A small one-floor flat lands on one router, and that is a real answer too.",
    limits:"About 900 sq ft per box through brick or concrete, 1,500 through light walls, at least one box per floor, and a corner or cabinet wastes much of the first box. Long thin homes, metal doors and crowded streets all break rules of thumb, so test every room before and after."},
  run:function(v){
    if(!pos(v.sq)||v.sq>50000||!isFinite(v.floors)||v.floors<1||v.floors>10||Math.floor(v.floors)!==v.floors)
      return "Enter the home size in square feet and a whole number of floors from 1 to 10 — for example 2200 and 2.";
    var per=v.walls==="Brick / concrete"?900:1500;
    var waste=v.where==="Centre of the home"?1:v.where==="Corner / one end"?0.72:0.55;
    function boxes(w){ return Math.max(v.floors,Math.ceil(v.sq/(per*w))); }
    var n=boxes(waste), central=boxes(1), verdict;
    if(n<=1) verdict="One good router is enough. Put it high, open and central, and spend nothing on extenders until a measured room test proves a dead spot.";
    else if(n===2&&v.floors===1) verdict="Two boxes. One extender placed halfway to the weak room — never inside it — can do this cheaply, but it repeats on the same channel and can halve speed there. A two-node mesh, or better a cable to a second access point, is the cleaner buy.";
    else verdict="Start with "+n+" mesh nodes, at least one per floor, wired backhaul where a cable can possibly run. An extender chain is the wrong tool at this size.";
    var move=waste<1?"\n\nMove the router first: "+(v.where==="Corner / one end"?"a corner throws half the signal at the street":"a cabinet or the back of a TV is a signal muffler")+
      ". High, open and central, this same home estimates at "+central+" box"+(central>1?"es":"")+" instead of "+n+" — placement is free, nodes are not.":"";
    return verdict+move+
      "\n\nPlacement tips: every extra box goes halfway between the router and the dead room, where signal is still strong; keep boxes off the floor and out of cabinets; same network name everywhere. Concrete eats mesh too — test every room here before and after, because placement beats node count."; }}; },
bottleneck:function(){ return {btn:"Find the ceiling",fields:[["plan","Package (Mbps)","number",300],
  ["dev","Device Wi-Fi","select","Wi-Fi 5",["Wi-Fi 4 / old","Wi-Fi 5","Wi-Fi 6","Wi-Fi 6E / 7"]],
  ["port","Router ports","select","Gigabit",["100 Mbps","Gigabit","2.5 Gbps"]]],
  run:function(v){ var cap={"Wi-Fi 4 / old":50,"Wi-Fi 5":400,"Wi-Fi 6":700,"Wi-Fi 6E / 7":1200}[v.dev];
    var port={"100 Mbps":94,Gigabit:940,"2.5 Gbps":2350}[v.port];
    var real=Math.min(v.plan,cap,port);
    return "Realistic ceiling about "+real+" Mbps\nPackage "+v.plan+" · device radio about "+cap+" · router port "+port+". The smallest number is your internet, whatever the bill says."; }}; },
myth:function(){ return {btn:"Answer",fields:[["q","Does wrapping a router in foil boost Wi-Fi?","select","Yes",["Yes","No"]],
  ["q2","Does a bigger package lower gaming ping?","select","Yes",["Yes","No"]],
  ["q3","Is 5 GHz always better than 2.4 GHz?","select","Yes",["Yes","No"]],
  ["q4","Does DNS change in-game ping?","select","Yes",["Yes","No"]]],
  run:function(v){ var s=[v.q,v.q2,v.q3,v.q4].filter(function(x){ return x==="No"; }).length;
    return s+" / 4\nFoil ruins the antenna pattern. Ping is distance and queues, not package size. 2.4 GHz wins through walls. DNS finds servers; it does not move them closer."; }}; },
sheet:function(){ return {btn:"Download the sheet",fields:[["isp","Provider and package","text",""],
  ["ssid","Wi-Fi name","text",""],["ip","Router address","text","192.168.1.1"],
  ["phone","Provider support number","text",""]],
  run:function(v){ var txt="HOME NETWORK SHEET\nProvider / package: "+v.isp+"\nWi-Fi name: "+v.ssid+
      "\nRouter address: "+v.ip+"\nSupport: "+v.phone+
      "\nPasswords: deliberately not on this sheet. Keep them in a password manager.";
    download("home-network-sheet.txt",txt); return txt; }}; },
funrating:function(){ return {btn:"Rate my speed",fields:[["down","Measured download (Mbps)","number",96],
  ["ping","Ping (ms)","number",14]],
  run:function(v){ var r=v.down<10?"Snail with a parcel":v.down<50?"Rickshaw in traffic":v.down<150?"Family car, clear road":v.down<500?"Express train":"Rocket with paperwork";
    return r+"\n"+n2(v.down)+" Mbps, "+n2(v.ping)+" ms. Fun label, measured numbers — share the real result card from the test."; }}; },
badge:function(){ return {btn:"Make the badge snippet",fields:[["name","Site name","text","Our Wi-Fi"]],
  run:function(v){ return '<a href="https://wifispeedpro.com/" rel="noopener">'+String(v.name).replace(/[<>&"]/g,"")+' — speed checked with WiFiSpeedPro</a>\nA plain honest link after the domain is live. No fake seal, no invented score.'; }}; },
shortcuts:function(){ return {btn:"Show shortcuts",fields:[],
  run:function(){ return "Ctrl+K / Cmd+K — search all tools\nTab — move through controls\nEnter — open the first search result\nEsc — close search, menu or chat\nEvery tool also works by touch; shortcuts are a bonus, never a requirement."; }}; },
qrlink:function(){ return {btn:"Make the QR code",fields:[["url","Link","text","https://wifispeedpro.com/"]],
  run:async function(v,out){ var raw=String(v.url).trim(), u=null;
    try{ u=new URL(raw); }catch(e){}
    if(!u||(u.protocol!=="https:"&&u.protocol!=="http:")||raw.length>2048) return "Enter a full https:// link.";
    if(u.username||u.password) return "Links with a username or password inside are refused — they hide the real destination.";
    if(/^(localhost|127\.|10\.|192\.168\.|169\.254\.)/i.test(u.hostname))
      return "That link points inside a local network, so a QR code for it would only work at home and could expose a router page. Refused.";
    var url=u.href;
    var warn=u.protocol!=="https:"?" Warning: this is plain http, not encrypted.":"";
    if(!window.qrcode) await new Promise(function(res,rej){ var s=document.createElement("script");
      s.src="assets/qrcode.js"; s.onload=res; s.onerror=rej; document.body.appendChild(s); });
    qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];
    var qr=null; for(var t=1;t<=40&&!qr;t++){ try{ var c=qrcode(t,"M"); c.addData(url,"Byte"); c.make(); qr=c; }catch(e){} }
    if(!qr) return "That link is too long for a QR code.";
    out.innerHTML=""; var box=document.createElement("div"); box.className="catqr";
    box.setAttribute("role","img"); box.setAttribute("aria-label","QR code for "+url);
    box.innerHTML=qr.createSvgTag({cellSize:8,margin:16,scalable:true}); out.appendChild(box);
    var p=document.createElement("p"); p.textContent="Scan to open: "+url+warn; out.appendChild(p);
    return null; }}; },
markdown:function(){ return {btn:"Format my result",fields:[["down","Download (Mbps)","number",96],
  ["up","Upload (Mbps)","number",40],["ping","Ping (ms)","number",12],["jitter","Jitter (ms)","number",3]],
  run:function(v){ return "Markdown:\n**WiFiSpeedPro** — ↓ "+v.down+" Mbps · ↑ "+v.up+" Mbps · ping "+v.ping+" ms · jitter "+v.jitter+" ms\n\nBBCode:\n[b]WiFiSpeedPro[/b] — Down "+v.down+" Mbps, Up "+v.up+" Mbps, Ping "+v.ping+" ms, Jitter "+v.jitter+" ms"; }}; },
/* ---- 12 extra calculators (1501-1512), beyond the 1,500 catalog ----
   Every one is a calculator or generator working from numbers the
   visitor enters. None of them probes a network, scans Wi-Fi or
   invents a measurement, and each one says so where it matters. */
bufferbloatGrade:function(){ return {btn:"Grade my bufferbloat",
  note:"Calculator, not a live probe: the grade comes from numbers you enter — copy idle and loaded ping from your test result at the top of this site, or from any test you trust.",
  fields:[["idle","Idle ping, nothing downloading (ms)","number",12],
  ["dl","Loaded ping while downloading (ms)","number",40],
  ["ul","Loaded ping while uploading (ms)","number",162]],
  info:{what:"Bufferbloat is the lag that appears only when the line is busy: a download or upload fills a queue in the router or modem, and your game, call or web page waits behind it. This grades how much ping your connection adds under load, separately for download and upload, because upload is usually the worse half.",
    how:"Run the speed test at the top of this site and copy its idle ping and its loaded ping numbers, or ping your router or a nearby server while the line is quiet, then again during a big download and a big upload. The worked example (12 ms idle, 40 ms downloading, 162 ms uploading) grades C overall.",
    limits:"Grades use added latency: A+ under 5 ms, A under 30, B under 60, C under 200, D under 400, F 400 or more. One test is one moment, Wi-Fi adds its own delay, and this calculator cannot see your router — it only does honest arithmetic on numbers you give it."},
  run:function(v){
    if(!pos(v.idle,v.dl,v.ul)) return "Enter your idle ping and both loaded pings in milliseconds, all above zero — for example 12, 40 and 162.";
    function grade(a){ return a<5?"A+":a<30?"A":a<60?"B":a<200?"C":a<400?"D":"F"; }
    var addD=Math.max(0,v.dl-v.idle), addU=Math.max(0,v.ul-v.idle);
    var gD=grade(addD), gU=grade(addU), worst=Math.max(addD,addU), g=grade(worst);
    var verdict={"A+":"Excellent. The line stays responsive even when it is full — games and calls should not notice other people downloading.",
      A:"Good. A busy line adds a little delay, but games and calls should stay comfortable.",
      B:"Fair. You may feel lag in fast games when someone starts a big download or upload.",
      C:"Noticeable bufferbloat. Calls can stutter and games can rubber-band while the line is busy, even on a fast package.",
      D:"Bad bufferbloat. The connection feels broken under load, however big the Mbps number is.",
      F:"Severe bufferbloat. Queues are swallowing seconds of delay; fixing this matters more than a bigger package."}[g];
    return "Overall grade: "+g+"  (+"+n2(worst)+" ms at worst)\n"+
      "Download: +"+n2(addD)+" ms added ("+n2(v.idle)+" → "+n2(v.dl)+" ms) · grade "+gD+"\n"+
      "Upload: +"+n2(addU)+" ms added ("+n2(v.idle)+" → "+n2(v.ul)+" ms) · grade "+gU+"\n\n"+verdict+
      "\n\nFix steps, in order:\n1. Turn on SQM / CAKE (or QoS) in the router and set its limits just below your measured speed — the SQM calculator here gives the numbers.\n2. Play and take calls on a cable if you can; Wi-Fi adds its own queue.\n3. Pause or schedule cloud backups, camera uploads and big downloads during games and calls.\n4. Measure again after one change only, so you know what helped."; }}; },
sqmCalc:function(){ return {btn:"Calculate SQM limits",
  fields:[["down","Measured download, wired if you can (Mbps)","number",100],
  ["up","Measured upload (Mbps)","number",20]],
  info:{what:"SQM (smart queue management, often called CAKE or fq_codel) stops one big download from making everything else lag. It only works when the router is told a speed slightly below the real line, so the queue forms in your router — where SQM controls it — instead of in the modem.",
    how:"Measure your real speed a few times, wired and at a busy hour if you can, and enter the lower honest numbers. The example uses 100 Mbps down and 20 Mbps up. Start with the 90% line, then re-grade your bufferbloat.",
    limits:"You trade a little top speed for a responsive line. If your provider's speed swings a lot by hour, base the numbers on the slow hour, and remember some routers label this QoS, SQM, CAKE or bufferbloat control — a few do not offer it at all."},
  run:function(v){
    if(!pos(v.down,v.up)) return "Enter your measured download and upload in Mbps, both above zero — for example 100 and 20.";
    function line(p,tag){ return p+"%: download "+n2(v.down*p/100)+" Mbps · upload "+n2(v.up*p/100)+" Mbps"+(tag?"  ← "+tag:""); }
    return "Try this first — "+line(90,"")+"\n\n"+line(85,"if lag remains")+"\n"+line(90,"start here")+"\n"+line(95,"only on a very stable fibre line")+
      "\n\nIn the router, turn SQM / CAKE on for both directions and type these limits in. Some routers ask for Kbps instead: multiply Mbps by 1,000 (90 Mbps = 90,000 Kbps). Then run the speed test again and check the bufferbloat grade — a slightly smaller speed number with a much better grade is the win."; }}; },
channelHelper:function(){ return {btn:"Recommend a channel",
  note:"A browser cannot scan the Wi-Fi around you, so this works from channels you can see — in your router's Wi-Fi scan, a Wi-Fi analyser app, or your computer's network details.",
  fields:[["band","Band","select","2.4 GHz",["2.4 GHz","5 GHz"]],
  ["seen","Neighbour channels you can see, comma list (or none)","text","1, 1, 6, 3, 11"]],
  info:{what:"Routers on the same or overlapping channel take turns with each other, which is why a strong signal can still be slow in a crowded street. On 2.4 GHz only channels 1, 6 and 11 do not overlap each other; on 5 GHz there is far more room, but some blocks are shared with radar.",
    how:"List the channel of every neighbour network you can see, repeating a number when several routers share it — the example 1, 1, 6, 3, 11 makes channel 11 the quiet choice. Write none if you truly see no neighbours.",
    limits:"Signal strength matters as well as count: one very strong neighbour can hurt more than three faint ones, and this helper cannot see strength. Channel rules differ by country, 149–165 is not allowed everywhere, and DFS channels may pause or move when radar is detected. Set the router's country correctly and let it obey the law."},
  run:function(v){
    var raw=String(v.seen||"").trim();
    if(!raw) return "Enter the neighbour channels you can see, like 1, 1, 6, 11 — or write none if there are no other networks.";
    var seen=[];
    if(raw.toLowerCase()!=="none"){
      var toks=raw.split(/[\s,;]+/).filter(Boolean);
      for(var i=0;i<toks.length;i++){
        if(!/^\d+$/.test(toks[i])) return "“"+toks[i]+"” is not a channel number. Use a comma list like 1, 6, 11 — or write none.";
        seen.push(parseInt(toks[i],10));
      }
    }
    if(v.band==="2.4 GHz"){
      var bad=seen.filter(function(c){ return c<1||c>14; });
      if(bad.length) return "Channel "+bad[0]+" is not a 2.4 GHz channel (they run 1–14). Check the band, then try again.";
      function score(ch){ var s=0; seen.forEach(function(c){ var d=Math.abs(c-ch); if(d<5) s+=(5-d)/5; }); return s; }
      var rows=[1,6,11].map(function(ch){ return {ch:ch,s:score(ch)}; });
      var best=rows.slice().sort(function(a,b){ return a.s-b.s||a.ch-b.ch; })[0];
      return "Use channel "+best.ch+" at 20 MHz width.\n\nCrowding score (exact neighbour = 1, overlapping ones count less):\n"+
        rows.map(function(r){ return "Channel "+r.ch+": "+n2(r.s); }).join("\n")+
        "\n\nOnly 1, 6 and 11 are worth choosing on 2.4 GHz — anything between overlaps two channels at once. Keep 20 MHz in a crowded area; 40 MHz there usually makes things slower, not faster. Change it in your router's own page, then measure again in your usual room.";
    }
    var blocks=[{name:"36–48",lo:36,hi:48,pref:0,note:"No radar checks, works with almost every device."},
      {name:"52–144 (DFS)",lo:52,hi:144,pref:2,note:"DFS warning: the router must listen for radar, so Wi-Fi can take a minute to appear after a reboot and may move channel by itself. Some older devices cannot see DFS at all."},
      {name:"149–165",lo:149,hi:165,pref:1,note:"Only where your country allows it, and sometimes at lower power — the router's country setting decides."}];
    var stray=seen.filter(function(c){ return !blocks.some(function(b){ return c>=b.lo&&c<=b.hi; }); });
    if(stray.length) return "Channel "+stray[0]+" is not in a normal 5 GHz block (36–48, 52–144 or 149–165). Check the band, then try again.";
    blocks.forEach(function(b){ b.n=seen.filter(function(c){ return c>=b.lo&&c<=b.hi; }).length; });
    var pick=blocks.slice().sort(function(a,b){ return a.n-b.n||a.pref-b.pref; })[0];
    return "Use the "+pick.name+" block at 80 MHz width.\n\nNeighbours seen per block:\n"+
      blocks.map(function(b){ return b.name+": "+b.n; }).join("\n")+"\n\n"+pick.note+
      "\n80 MHz is the sweet spot at home; 160 MHz needs a very quiet street and devices that support it. Change it in your router's own page, then measure again where you actually sit."; }}; },
streamsCalc:function(){ return {btn:"Check my household",
  fields:[["down","Measured download (Mbps)","number",100],["up","Measured upload (Mbps)","number",20],
  ["k4","4K streams at once","number",2],["hd","1080p streams at once","number",2],
  ["zoom","Zoom / Teams 1080p calls","number",1],["games","People gaming online","number",1]],
  info:{what:"Packages are sold on one big number, but a household fails at the busiest hour, when televisions, calls and games share the line. This adds up a realistic busy moment and shows the headroom left in each direction.",
    how:"Enter measured speed, not the package promise, and count what really runs at the same time on a busy evening. The example — two 4K, two 1080p, one call and one game on 100/20 Mbps — needs 49 Mbps down and passes with room to spare.",
    limits:"Allowances used: 4K 15 Mbps down, 1080p 5, a 1080p call 3.0 down and 3.8 up, gaming 6 down and 1 up. Streaming services vary, downloads and backups are not counted, and gaming cares more about ping and jitter than Mbps — a pass here with bad ping still lags."},
  run:function(v){
    if(!pos(v.down,v.up)) return "Enter your measured download and upload in Mbps, both above zero.";
    var counts=[v.k4,v.hd,v.zoom,v.games];
    if(counts.some(function(c){ return !isFinite(c)||c<0||Math.floor(c)!==c; }))
      return "Counts must be whole numbers, zero or more — for example 2, 2, 1 and 1.";
    if(!counts.some(function(c){ return c>0; })) return "Add at least one stream, call or game, otherwise there is nothing to check.";
    var needD=v.k4*15+v.hd*5+v.zoom*3.0+v.games*6, needU=v.zoom*3.8+v.games*1;
    var headD=(v.down-needD)/v.down*100, headU=(v.up-needU)/v.up*100;
    var verdict=(needD>v.down||needU>v.up)?"Fail — the busy hour wants more than the line gives. Something will buffer, drop quality or lag; a bigger package, fewer 4K streams, or downloads moved to the night are the honest fixes."
      :(headD<25||headU<25)?"Tight — it fits on paper, but with under 25% headroom one download, backup or busy evening at the provider will be felt. SQM in the router helps the sharing feel fair."
      :"Pass — the busy hour fits with healthy headroom. If it still feels slow, suspect Wi-Fi coverage, ping or bufferbloat before the package size.";
    return "Needed at the busy moment: "+n2(needD)+" Mbps down · "+n2(needU)+" Mbps up\n"+
      "Headroom: "+n2(headD)+"% of download · "+n2(headU)+"% of upload\n\n"+verdict+
      (v.games?"\n\nGaming note: the game itself uses little speed. Ping, jitter and packet loss decide how it feels, so check those in the test above — and a cable beats Wi-Fi for all three.":""); }}; },
liveBitrate:function(){ return {btn:"Calculate safe bitrate",
  fields:[["up","Measured upload (Mbps)","number",10],
  ["q","Resolution and frame rate","select","1080p60",["720p30","720p60","1080p30","1080p60","1440p60","4K60"]]],
  info:{what:"Live streaming fails when the encoder asks for more upload than the line can hold every second, not just on a good test. This keeps the stream at or below about 75% of your measured upload, leaving room for the game, chat, voice and the line's own bad moments.",
    how:"Measure upload a few times at the hour you stream and enter the lower number. The example — 10 Mbps upload at 1080p60 — allows 7,500 Kbps safely, so the usual 6,000 Kbps target fits.",
    limits:"Typical video targets used: 720p30 3,000, 720p60 4,500, 1080p30 4,500, 1080p60 6,000, 1440p60 12,000 and 4K60 20,000 Kbps, before audio. Platform caps still apply — Twitch holds most streams near 6,000 Kbps, so 1440p and 4K are mainly a YouTube question — and a wired connection matters more than any setting."},
  run:function(v){
    if(!pos(v.up)) return "Enter your measured upload in Mbps, above zero — for example 10.";
    var target={"720p30":3000,"720p60":4500,"1080p30":4500,"1080p60":6000,"1440p60":12000,"4K60":20000}[v.q];
    var safe=Math.floor(v.up*1000*0.75), use=Math.min(target,safe);
    var verdict=safe>=target?"Comfortable. Your upload holds "+v.q+" at its usual target with headroom left for the game and voice."
      :safe>=target*0.7?"Tight. "+v.q+" will run below its usual target and may look soft in fast motion. Try it, watch dropped frames in your streaming software, and be ready to step down one level."
      :"Too much for this upload. Drop the resolution or frame rate — a clean 720p stream keeps viewers better than a buffering "+v.q+" one.";
    return "Set video bitrate to "+use.toLocaleString("en-US")+" Kbps for "+v.q+".\n"+
      "Safe ceiling (75% of "+n2(v.up)+" Mbps upload): "+safe.toLocaleString("en-US")+" Kbps · usual "+v.q+" target: "+target.toLocaleString("en-US")+" Kbps\n\n"+verdict+
      "\nAdd about 160 Kbps for audio inside that ceiling, stream on a cable if you can, and pause cloud backups and camera uploads while you are live."; }}; },
dataCap:function(){ return {btn:"Work out my cap",
  fields:[["cap","Data cap","number",500],["unit","Unit","select","GB",["GB","TB"]],
  ["days","Days it must last","number",30]],
  info:{what:"A monthly cap is hard to feel until it becomes a daily allowance and hours of television. This turns the cap into GB per day, the average speed it allows if spread perfectly evenly, and how much 1080p or 4K streaming it really buys.",
    how:"Enter the cap from your package and the days in the billing period. The example — 500 GB over 30 days — is 16.67 GB a day, about 222 hours of 1080p or 74 hours of 4K in the month, before anything else uses data.",
    limits:"Streaming maths uses 5 Mbps for 1080p (2.25 GB an hour) and 15 Mbps for 4K (6.75 GB an hour); real services move up and down with the scene. TB counts as 1,000 GB here, game downloads and updates often eat a cap faster than television, and some providers count upload too."},
  run:function(v){
    if(!pos(v.cap,v.days)) return "Enter the cap and the number of days, both above zero — for example 500 GB and 30 days.";
    var gb=v.unit==="TB"?v.cap*1000:v.cap;
    return n2(gb/v.days)+" GB per day\n"+
      "Spread perfectly evenly, "+n2(gb)+" GB over "+n2(v.days)+" days is an average of "+n2(gb*8000/(v.days*86400))+" Mbps, day and night.\n\n"+
      "If it all went on streaming:\n1080p at 5 Mbps: about "+n2(gb/2.25)+" hours ("+n2(gb/2.25/v.days)+" hours a day)\n"+
      "4K at 15 Mbps: about "+n2(gb/6.75)+" hours ("+n2(gb/6.75/v.days)+" hours a day)\n\n"+
      "In a real home, downloads, updates, calls and backups share the same cap — check the provider's own usage meter mid-month, not on the last day."; }}; },
ispValue:function(){ return {btn:"Check the package value",
  fields:[["price","Monthly price","number",3000],["cur","Currency","text","Rs."],
  ["pd","Promised download (Mbps)","number",100],["pu","Promised upload (Mbps)","number",20],
  ["md","Measured download (Mbps)","number",72],["mu","Measured upload (Mbps)","number",18]],
  info:{what:"Two packages with the same headline speed can be very different value once price, upload and the speed that actually arrives are counted. This shows price per promised Mbps, the share of the promise you measured, and how much upload the package really includes.",
    how:"Copy the promise from your bill and the measured numbers from a wired test, or beside the router on 5 GHz. The example pays Rs. 3,000 for 100/20 Mbps and measures 72/18 — 72% of the promised download.",
    limits:"Packages are usually sold as “up to”, measured at the router with a cable, so one Wi-Fi test in a far room proves little. Before complaining, test wired at different times of day and keep the results with dates — that evidence gets a better answer than one angry screenshot."},
  run:function(v){
    if(!pos(v.price,v.pd,v.pu,v.md,v.mu)) return "Enter the monthly price and all four speeds, above zero — promised and measured, download and upload.";
    var cur=String(v.cur||"").trim(); function money(x){ return (cur?cur+" ":"")+n2(x); }
    var pctD=v.md/v.pd*100, pctU=v.mu/v.pu*100;
    var verdict=pctD>=90?"You are getting essentially what was promised. If the internet still feels slow, look at Wi-Fi coverage, ping and bufferbloat before the package."
      :pctD>=75?"Close to the promise, and inside what many “up to” packages deliver at busy hours. Worth watching, not yet worth a fight."
      :pctD>=50?"Well below the promise. Test wired at different times of day first; if wired tests stay here, the provider has something to explain."
      :"Far below the promise. Rule out your own Wi-Fi with a wired test beside the router, then send dated results to the provider and ask what speed your line is actually set to.";
    return "Price per promised download Mbps: "+money(v.price/v.pd)+" a month\n"+
      "Download received: "+n2(pctD)+"% of promised ("+n2(v.md)+" of "+n2(v.pd)+" Mbps)\n"+
      "Upload received: "+n2(pctU)+"% of promised ("+n2(v.mu)+" of "+n2(v.pu)+" Mbps)\n"+
      "Upload ratio: promised upload is "+n2(v.pu/v.pd*100)+"% of download · measured "+n2(v.mu/v.md*100)+"%\n"+
      "Price per measured download Mbps: "+money(v.price/v.md)+" a month\n\n"+verdict; }}; },
mtuCalc:function(){ return {btn:"Calculate MSS",
  fields:[["type","Connection type","select","Standard Ethernet / fibre — 1500",
    ["Standard Ethernet / fibre — 1500","PPPoE (DSL / some fibre) — 1492","Tunnel / VPN example — 1450","Custom — use the MTU below"]],
  ["mtu","MTU, only for Custom (bytes)","number",1500]],
  info:{what:"MTU is the largest packet a connection carries in one piece, and MSS is how much real data fits inside after headers. PPPoE spends 8 bytes on its own wrapping, which is why DSL lines so often want 1492 instead of 1500, and tunnels spend more.",
    how:"Pick your connection type, or choose Custom and type the MTU your provider or router states. The standard example, 1500, gives an IPv4 MSS of 1460 and an IPv6 MSS of 1440.",
    limits:"Do not change MTU blindly: the wrong value breaks some websites while others load, which is a miserable fault to chase. Modern routers usually negotiate this correctly, IPv6 needs at least 1280, and jumbo frames above 1500 only work when every device on the path agrees."},
  run:function(v){
    var mtu=v.type.indexOf("1492")>=0?1492:v.type.indexOf("1450")>=0?1450:v.type.indexOf("Custom")===0?v.mtu:1500;
    if(!isFinite(mtu)||Math.floor(mtu)!==mtu||mtu<576||mtu>9000)
      return "Enter a whole-number MTU between 576 and 9000 bytes — home connections are almost always 1450 to 1500.";
    return "MTU "+mtu+" bytes\nIPv4 MSS: "+(mtu-40)+" bytes  (MTU − 20 IP − 20 TCP)\n"+
      "IPv6 MSS: "+(mtu-60)+" bytes  (MTU − 40 IP − 20 TCP)\n\n"+
      (mtu<1280?"Warning: this is below the 1280-byte minimum IPv6 requires, so IPv6 cannot work properly at this MTU.\n\n":"")+
      (mtu>1500?"Above 1500 is jumbo-frame territory: fine inside a wired network built for it, never a home internet setting.\n\n":"")+
      "Common presets: 1500 standard Ethernet and most fibre · 1492 PPPoE · 1450 some tunnels and VPNs. If everything works, the best MTU change is usually none."; }}; },
vpnLoss:function(){ return {btn:"Measure the VPN cost",
  fields:[["off","Download without VPN (Mbps)","number",100],["on","Download with VPN (Mbps)","number",70],
  ["pOff","Ping without VPN (ms)","number",12],["pOn","Ping with VPN (ms)","number",38]],
  info:{what:"A VPN sends your traffic on a detour through another city, encrypted, so some speed and some ping is the normal price of the privacy. This puts exact numbers on that price and says what the connection is still good for.",
    how:"Run the speed test with the VPN off, then on, to the same kind of server at the same hour, and enter both. The example — 100 Mbps falling to 70, ping 12 rising to 38 — is a 30% speed loss and 26 ms of added ping.",
    limits:"One pair of tests is a snapshot: VPN server load and the hour change the answer, so try the nearest server and a modern protocol before judging. And a VPN does not fix slow Wi-Fi, a weak room or a small package — it can only change the route after your router."},
  run:function(v){
    if(!pos(v.off,v.on,v.pOff,v.pOn)) return "Enter download and ping with the VPN off and on, all above zero — for example 100, 70, 12 and 38.";
    var loss=(v.off-v.on)/v.off*100, add=v.pOn-v.pOff;
    var gaming=v.pOn<=50?"Gaming: ping is still in a playable range for most games, though fast shooters feel every added millisecond."
      :v.pOn<=100?"Gaming: playable for casual and slower games; fast shooters will feel the detour."
      :"Gaming: this VPN route is too far for fast games. Play without it, or pick a much nearer server.";
    var streaming=v.on>=25?"Streaming: enough for 4K with headroom."
      :v.on>=10?"Streaming: 1080p comfortably, 4K only if nothing else is busy."
      :v.on>=5?"Streaming: 1080p on a quiet line, safer at 720p."
      :"Streaming: standard definition territory — the VPN route or the line needs help.";
    var calls=v.on>=10&&v.pOn<=150?"Calls: video calls should be fine."
      :"Calls: expect soft video or delay; a nearer VPN server usually fixes it.";
    return (loss>=0?"Speed loss: "+n2(loss)+"%  ("+n2(v.off)+" → "+n2(v.on)+" Mbps)"
        :"Faster with the VPN in this test by "+n2(-loss)+"%  ("+n2(v.off)+" → "+n2(v.on)+" Mbps) — that happens when the VPN route beats your provider's route; it is routing, not magic, and it may not repeat at every hour")+
      "\nPing change: "+(add>=0?"+":"")+n2(add)+" ms  ("+n2(v.pOff)+" → "+n2(v.pOn)+" ms)\n\n"+gaming+"\n"+streaming+"\n"+calls+
      "\n\nA VPN does not fix slow Wi-Fi. If the room is weak without it, it stays weak with it — fix coverage first, then judge the VPN."; }}; },
gamingGenre:function(){ return {btn:"Check my genres",
  note:"An estimate from numbers you enter. The exact ping to a game server only exists inside that game, on that server, at that hour.",
  fields:[["ping","Ping (ms)","number",35],["jitter","Jitter (ms)","number",4],
  ["loss","Packet loss (%)","number",0.2]],
  info:{what:"“Good ping” depends on the game. A tactical shooter is decided in milliseconds, a battle royale forgives a little more, and a turn-based game barely cares. Jitter and packet loss matter as much as the headline ping, because they are what rubber-banding is made of.",
    how:"Enter ping, jitter and packet loss from the test at the top of this site, measured where you actually play. The example — 35 ms ping, 4 ms jitter, 0.2% loss — is good for tactical shooters and excellent for the rest.",
    limits:"Rules of thumb used: tactical FPS best under 30–50 ms, battle royale under 40–80, MOBA comfortable to about 90, casual and turn-based far beyond that. Your real server may be in another country, so treat this as a guide to your connection, then read the game's own ping display in a match."},
  run:function(v){
    if(!pos(v.ping)||!isFinite(v.jitter)||v.jitter<0||!isFinite(v.loss)||v.loss<0||v.loss>100)
      return "Enter ping above zero, jitter of zero or more, and packet loss between 0 and 100% — for example 35, 4 and 0.2.";
    function verdict(name,ex,good,ok){
      var s=v.ping<=ex?"Excellent":v.ping<=good?"Good":v.ping<=ok?"Playable, with a handicap":"Rough";
      return name+": "+s+" at "+n2(v.ping)+" ms";
    }
    var stability=(v.loss>=5||v.jitter>30)?"Stability is the real problem: this much jitter or loss makes even a low ping feel broken. Try a cable, 5 GHz near the router, and pause uploads before blaming the server."
      :(v.loss>=2||v.jitter>15)?"Stability warning: jitter or loss at this level causes rubber-banding that the ping number hides. A cable is the first fix."
      :(v.loss>=0.5||v.jitter>8)?"Mostly stable, with occasional spikes likely. Fine for most play; a cable would smooth the rest."
      :"Stable line: low jitter and loss, which is what makes a ping number trustworthy.";
    return verdict("Tactical FPS (Valorant, CS2)",30,50,80)+"\n"+
      verdict("Battle royale (PUBG, Fortnite, Warzone)",40,80,120)+"\n"+
      verdict("MOBA (League, Dota)",50,90,140)+"\n"+
      verdict("Casual, racing and turn-based",80,150,250)+"\n\n"+stability+
      "\n\nEstimate only: exact game-server ping needs the game itself, on your server, at your hour."; }}; },
embedWidget:function(){ return {btn:"Make my embed code",
  fields:[["style","Widget style","select","Mini speed test",["Mini speed test","Ping only","Simple button"]],
  ["site","Your site or shop name","text","Our Café Wi-Fi"]],
  info:{what:"A small speed or ping widget lets a café, school, shop or blog offer visitors a real connection check without building one, with a plain attribution link back to WiFiSpeedPro. This generator writes the copy-paste snippet and shows a preview of the box.",
    how:"Choose the style, type your site name, and copy the code into your page where the widget should sit. The preview below the code shows the honest shape of it — a name, a button and the attribution, no fake score.",
    limits:"Honest timing: the widget page goes live after wifispeedpro.com is published, so the snippet is ready to keep but will only start working at launch. Until then the attribution link is the whole widget, and nobody should promise visitors more."},
  preview:function(v,box,data){
    box.innerHTML="";
    var card=document.createElement("div"); card.className="catembedcard";
    var t=document.createElement("b"); t.textContent=data.site; card.appendChild(t);
    var p=document.createElement("p");
    p.textContent=data.style==="Ping only"?"Check ping and jitter":data.style==="Simple button"?"Internet speed test":"Download · Upload · Ping";
    card.appendChild(p);
    var b=document.createElement("span"); b.className="catembedbtn";
    b.textContent=data.style==="Ping only"?"Test ping":"Start speed test"; card.appendChild(b);
    var a=document.createElement("small"); a.textContent="Powered by WiFiSpeedPro"; card.appendChild(a);
    box.appendChild(card);
  },
  run:function(v){
    var site=String(v.site||"").trim();
    if(!site) return "Type your site or shop name first — it goes in the widget and the code.";
    if(site.length>80) return "Keep the name under 80 characters, so the widget stays tidy on a phone.";
    function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
    var kind=v.style==="Ping only"?"ping":v.style==="Simple button"?"button":"speed";
    var code='<iframe src="https://wifispeedpro.com/embed/speed-test/?mode='+kind+'&amp;site='+encodeURIComponent(site)+'" title="WiFi speed test" loading="lazy" style="width:100%;height:'+(kind==="button"?220:420)+'px;border:0" referrerpolicy="no-referrer"></iframe>\n'+
      '<p><a href="https://wifispeedpro.com/" rel="noopener">'+esc(site)+' — WiFi speed test by WiFiSpeedPro</a></p>';
    return {text:code+"\n\nCopy result copies the code only. Honest note: the widget page goes live after wifispeedpro.com is published — keep the snippet ready, and the widget starts working at launch. The link under it means the box is never a dead hole in your page.",
      copy:code, preview:{site:site,style:v.style}}; }}; },
shareChallenge:function(){ return {btn:"Write my challenge",
  note:"Only numbers you enter go into the text. Nothing is measured, rounded up or invented here.",
  fields:[["kind","Challenge","select","Router vs Bedroom",
    ["Router vs Bedroom","ISP Proof: plan vs measured","Gaming Ping under 20 ms","4K Ready?"]],
  ["a","First number — router Mbps / plan Mbps / ping ms / download Mbps","number",100],
  ["b","Second number — bedroom Mbps / measured Mbps / jitter ms / upload Mbps","number",42]],
  info:{what:"Speed results travel when they become a small challenge: how much speed survives to the bedroom, how much of the plan really arrives, whether ping beats 20 ms, or whether the line is ready for 4K. This writes the ready-to-send text from your own numbers.",
    how:"Measure first, then pick the challenge and type the two numbers its labels name. The example — 100 Mbps at the router, 42 in the bedroom — keeps 42% of the speed through the walls. Copy the text into WhatsApp, Facebook or X yourself.",
    limits:"The text is only as honest as the numbers typed into it, so measure at the same hour and say so if a room was far. The wifispeedpro.com address in the text goes live when the domain is published; until launch, send the numbers without promising the link works yet."},
  run:function(v){
    if(!pos(v.a)||!isFinite(v.b)||v.b<0)
      return "Enter both numbers from your own test — the first above zero, the second zero or more. For Router vs Bedroom, for example 100 and 42.";
    var main="",short="";
    if(v.kind==="Router vs Bedroom"){
      if(!pos(v.b)) return "Enter the bedroom speed too, above zero — a room with no signal is a coverage problem, not a challenge.";
      var kept=v.b/v.a*100;
      main="Router vs Bedroom challenge: "+n2(v.a)+" Mbps beside my router, "+n2(v.b)+" Mbps in my bedroom. My walls keep "+n2(kept)+"% of the speed. Test yours — beside the router, then in your usual room: wifispeedpro.com";
      short="Router "+n2(v.a)+" Mbps → bedroom "+n2(v.b)+" Mbps ("+n2(kept)+"% survives my walls). Beat that? wifispeedpro.com";
    }else if(v.kind==="ISP Proof: plan vs measured"){
      if(!pos(v.b)) return "Enter the measured speed too, above zero.";
      var pct=v.b/v.a*100;
      main="ISP Proof: my plan promises "+n2(v.a)+" Mbps and I measured "+n2(v.b)+" Mbps — "+n2(pct)+"% of the promise. Test wired, at different times, and keep the dated results: wifispeedpro.com";
      short="Plan "+n2(v.a)+" Mbps, measured "+n2(v.b)+" Mbps ("+n2(pct)+"%). What does your provider really deliver? wifispeedpro.com";
    }else if(v.kind==="Gaming Ping under 20 ms"){
      var win=v.a<20;
      main="Gaming Ping challenge: my ping is "+n2(v.a)+" ms with "+n2(v.b)+" ms jitter — "+(win?"under 20 ms. Your move.":"not under 20 ms yet. Cable, nearer server, then I try again.")+" Measure yours: wifispeedpro.com";
      short="Ping "+n2(v.a)+" ms · jitter "+n2(v.b)+" ms. "+(win?"Under 20 — beat it?":"Chasing under 20.")+" wifispeedpro.com";
    }else{
      if(!pos(v.b)) return "Enter the upload speed too, above zero.";
      var state=v.a>=25?"4K ready, with headroom":v.a>=15?"4K on a quiet line, tight when the house is busy":"not 4K ready yet — 1080p is the honest setting";
      main="4K Ready? My line measures "+n2(v.a)+" Mbps down and "+n2(v.b)+" Mbps up: "+state+". One 4K stream wants about 15 Mbps, 25 to be comfortable. Check yours: wifispeedpro.com";
      short=n2(v.a)+"/"+n2(v.b)+" Mbps — "+state+". wifispeedpro.com";
    }
    return {text:"WhatsApp / Facebook:\n"+main+"\n\nX (short):\n"+short+
      "\n\nCopy result copies both versions. Your numbers, your test — nothing here was invented, and the domain goes live at publish.",
      copy:main+"\n\n"+short}; }}; },
/* ---- 7 more calculators (1513-1519), duplicate-checked ----
   #1411 already answers mesh/extender need, so it was upgraded in
   place instead of counted twice. These seven are static calculators
   and generators: no probe, no live DNS lookup, no scanned Wi-Fi. */
wifiGeneration:function(){ return {btn:"Check the generation",
  note:"Calculator, not a scan: a browser cannot read your router's generation, channel or signal. Pick what the router and device labels say.",
  fields:[["gen","Generation","select","Wi-Fi 6 (802.11ax)",
    ["Wi-Fi 4 (802.11n)","Wi-Fi 5 (802.11ac)","Wi-Fi 6 (802.11ax)","Wi-Fi 6E","Wi-Fi 7 (802.11be)"]],
  ["band","Band","select","5 GHz",["2.4 GHz","5 GHz","6 GHz"]],
  ["width","Channel width","select","80 MHz",["20 MHz","40 MHz","80 MHz","160 MHz","320 MHz"]]],
  info:{what:"Router boxes add every band and every stream into one huge number that no single phone can ever use. This separates three honest numbers: the generation's marketing maximum, the link rate of one typical two-stream phone or laptop on the band and width you pick, and the speed such a device really gets near the router.",
    how:"Read the generation off the router label and the phone or laptop — the older of the two wins — then pick the band and channel width from the router page. The worked example, Wi-Fi 6 on 5 GHz at 80 MHz, links at 1,201 Mbps and really delivers about 540–781 Mbps near the router.",
    limits:"Two streams, clean air, same room, and about 45–65% of the link rate after Wi-Fi overhead. Walls, neighbours, an old device or a 100 Mbps router port all cut it further, 6 GHz and wide channels are not allowed everywhere, and your package is still the ceiling for the internet itself."},
  run:function(v){
    var G={"Wi-Fi 4 (802.11n)":{max:"600 Mbps (4 streams, 40 MHz)",bands:["2.4 GHz","5 GHz"],phy:{20:144,40:300}},
      "Wi-Fi 5 (802.11ac)":{max:"6.9 Gbps (8 streams, 160 MHz)",bands:["5 GHz"],phy:{20:173,40:400,80:867,160:1733}},
      "Wi-Fi 6 (802.11ax)":{max:"9.6 Gbps (8 streams, 160 MHz)",bands:["2.4 GHz","5 GHz"],phy:{20:287,40:574,80:1201,160:2402}},
      "Wi-Fi 6E":{max:"9.6 Gbps (8 streams, 160 MHz)",bands:["2.4 GHz","5 GHz","6 GHz"],phy:{20:287,40:574,80:1201,160:2402}},
      "Wi-Fi 7 (802.11be)":{max:"46 Gbps (16 streams, 320 MHz)",bands:["2.4 GHz","5 GHz","6 GHz"],phy:{20:344,40:688,80:1441,160:2882,320:5765}}};
    var g=G[v.gen], w=parseInt(v.width,10);
    if(!g) return "Pick a Wi-Fi generation first.";
    if(g.bands.indexOf(v.band)<0)
      return v.gen+" does not exist on "+v.band+". It runs on "+g.bands.join(" and ")+
        (v.gen.indexOf("Wi-Fi 5")===0?" only — the 2.4 GHz half of such a router is Wi-Fi 4.":".")+
        " Pick a real combination and try again.";
    if(!g.phy[w]) return v.gen+" has no "+w+" MHz channels. Its widths are "+
      Object.keys(g.phy).join(", ")+" MHz — a box that promises more is adding bands together.";
    if(v.band==="2.4 GHz"&&w>40) return "2.4 GHz stops at 40 MHz, and in a crowded street even 40 usually loses to a clean 20 MHz on channel 1, 6 or 11.";
    if(v.band==="5 GHz"&&w>160) return "320 MHz channels live only on 6 GHz, and only where the country allows them. On 5 GHz the honest ceiling is 160 MHz, with 80 the calmer home choice.";
    var phy=g.phy[w], lo=Math.round(phy*0.45), hi=Math.round(phy*0.65);
    var warn=v.band==="2.4 GHz"&&w===40?"\n40 MHz on 2.4 GHz needs an empty street; with neighbours, 20 MHz is usually faster in real life.":
      w>=160?"\nWide channels need clean air and the right country rules — 160 MHz on 5 GHz often touches DFS radar channels, and 6 GHz is not open everywhere.":"";
    return "Realistic speed, same room: about "+n2(lo)+"–"+n2(hi)+" Mbps for one typical two-stream device\n"+
      "Link rate (PHY) of this setup: "+n2(phy)+" Mbps\n"+
      "Marketing maximum of "+v.gen+": "+g.max+" — every stream at once, which no phone has. Box names like AX3000 also add the bands together.\n\n"+
      "Both ends must agree: router AND device need "+v.gen+", "+v.band+" and "+w+" MHz, or the connection falls back to the older, narrower side. A Wi-Fi 7 router cannot make a Wi-Fi 5 phone faster than Wi-Fi 5."+
      (hi>940?"\nPast about 940 Mbps a gigabit router port or cable becomes the ceiling; multi-gig ports are part of the real price.":"")+warn+
      "\n\nThrough walls expect much less, and the internet can never beat your package. Measure here beside the router, then in your usual room — that pair of numbers is the truth for your home."; }}; },
subnetSplitter:function(){ return {btn:"Split the block",
  fields:[["cidr","CIDR block","text","192.168.1.0/24"],
  ["mode","Split by","select","Number of subnets",["Number of subnets","Hosts per subnet"]],
  ["amount","Amount","number",4]],
  info:{what:"Equal subnetting (FLSM) cuts one network into identical pieces — four classrooms, eight camera groups, a floor per subnet. For unequal pieces use the VLSM designer in the tool library instead; this tool keeps every piece the same size, which is what most routers and exams ask for.",
    how:"Enter the block and either how many subnets you want or how many hosts each must hold. The worked example splits 192.168.1.0/24 into four /26 subnets of 62 usable hosts each. Asking for five subnets makes eight, because subnets only come in powers of two, and it says so.",
    limits:"IPv4 only, and the first 64 subnets are listed when a split makes more, with the true total named. /31 is the two-address point-to-point special case and /32 a single host; ordinary LANs should stop at /30. Check the router really supports the plan before renumbering a live network."},
  run:function(v){
    var c=parseCidr4(v.cidr);
    if(!c) return "Enter a CIDR block like 192.168.1.0/24 — an IPv4 address, a slash, and a prefix from 0 to 32.";
    if(!isFinite(v.amount)||v.amount<1||Math.floor(v.amount)!==v.amount)
      return "The amount must be a whole number of 1 or more — for example 4 subnets, or 50 hosts per subnet.";
    var newP;
    if(v.mode==="Number of subnets"){
      newP=c.prefix+(v.amount===1?0:Math.ceil(Math.log2(v.amount)));
      if(newP>32) return "That many subnets do not exist inside /"+c.prefix+": even single-address /32 pieces give only "+
        commaString(String(Math.pow(2,32-c.prefix)))+". Start from a bigger block.";
    } else {
      var block=Math.pow(2,Math.ceil(Math.log2(v.amount+2)));
      newP=32-Math.log2(block);
      if(newP<c.prefix) return v.amount+" hosts need a /"+newP+" per subnet, which is bigger than the whole /"+
        c.prefix+" you started with. Bigger block, or fewer hosts per subnet.";
    }
    var size=Math.pow(2,32-newP), total=Math.pow(2,newP-c.prefix);
    var usable=newP===32?1:newP===31?2:size-2, shown=Math.min(total,64), lines=[];
    for(var i=0;i<shown;i++){
      var net=c.network+i*size, end=net+size-1;
      lines.push((i+1)+". "+intIp(net)+"/"+newP+
        (newP===32?" · single host "+intIp(net):
         newP===31?" · both addresses usable "+intIp(net)+" – "+intIp(end)+" (point-to-point, no broadcast)":
         " · usable "+intIp(net+1)+" – "+intIp(end-1)+" · broadcast "+intIp(end)));
    }
    return intIp(c.network)+"/"+c.prefix+" → "+commaString(String(total))+" subnet"+(total>1?"s":"")+
      " of /"+newP+", "+commaString(String(usable))+" usable host"+(usable>1?"s":"")+" each"+
      (c.entered!==c.network?"\n(You entered a host address; the block itself starts at "+intIp(c.network)+"/"+c.prefix+".)":"")+
      (v.mode==="Number of subnets"&&total!==v.amount?"\nSubnets come in powers of two, so "+v.amount+" requested makes "+total+" real ones — the spares are free future rooms.":"")+
      "\n\n"+lines.join("\n")+
      (total>shown?"\n\nShowing the first "+shown+" of "+commaString(String(total))+" subnets, so the page stays readable. The pattern continues every "+commaString(String(size))+" addresses; split a smaller block to list any other stretch.":""); }}; },
cidrOverlap:function(){ return {btn:"Check for overlap",
  fields:[["a","First CIDR block","text","192.168.1.0/24"],
  ["b","Second CIDR block","text","192.168.1.128/25"]],
  info:{what:"Overlapping networks are why a VPN connects but nothing loads, or a new office subnet quietly fights the cameras. This checks two IPv4 CIDR blocks and names the exact addresses they share.",
    how:"Type both blocks as the routers show them. The worked example, 192.168.1.0/24 against 192.168.1.128/25, overlaps on 192.168.1.128 – 192.168.1.255, because the second block sits completely inside the first.",
    limits:"Proper CIDR blocks are never half-overlapping: aligned blocks either nest or miss each other entirely, so a host address like 192.168.1.10/24 is first read as its block, 192.168.1.0/24. IPv4 only, and NAT can hide an overlap without fixing it."},
  run:function(v){
    var a=parseCidr4(v.a), b=parseCidr4(v.b);
    if(!a||!b) return "Enter two CIDR blocks like 192.168.1.0/24 and 10.0.0.0/8 — IPv4 address, slash, prefix 0 to 32. "+
      (!a?"The first one":"The second one")+" could not be read.";
    var lo=Math.max(a.network,b.network), hi=Math.min(a.last,b.last);
    var nameA=intIp(a.network)+"/"+a.prefix, nameB=intIp(b.network)+"/"+b.prefix;
    if(lo>hi) return "No overlap. "+nameA+" ("+intIp(a.network)+" – "+intIp(a.last)+") and "+
      nameB+" ("+intIp(b.network)+" – "+intIp(b.last)+") share no addresses.\n\n"+
      "Plain verdict: these two can live on the same router or VPN without fighting over addresses. Keep them written down; the next subnet is the one that usually collides.";
    var rel=a.network===b.network&&a.prefix===b.prefix?"They are the same block twice.":
      a.size>b.size?"The second block sits completely inside the first.":
      "The first block sits completely inside the second.";
    return "Yes — they overlap.\n"+nameA+" ("+intIp(a.network)+" – "+intIp(a.last)+")\n"+
      nameB+" ("+intIp(b.network)+" – "+intIp(b.last)+")\n"+
      "Shared range: "+intIp(lo)+" – "+intIp(hi)+" ("+commaString(String(hi-lo+1))+" addresses)\n"+
      rel+"\n\nPlain verdict: do not put both on one router, VPN or office network as separate networks — devices in the shared range will be reachable sometimes and mysteriously not others. Renumber the smaller or newer side, ideally to a block nobody's home router uses by default."; }}; },
ipv6Prefix:function(){ return {btn:"Calculate the prefix",
  fields:[["cidr","IPv6 address / prefix","text","2001:db8:1234::/48"]],
  info:{what:"An IPv6 prefix is a whole neighbourhood of addresses: a provider hands a home a /56 or /48, and every ordinary LAN inside it is a /64. This shows where a prefix starts and ends, how many addresses it really holds, and how many /64 networks fit inside.",
    how:"Enter the address and prefix exactly as the router or provider writes them. The worked example, 2001:db8:1234::/48, holds 2^80 addresses and 65,536 separate /64 networks — 2001:db8 is the documentation range, safe for examples.",
    limits:"Address counts are exact arithmetic, not a promise that a provider routes the block to you, and nobody uses the addresses one by one: the useful number is almost always the /64 count. A prefix longer than /64 breaks normal address auto-configuration on a LAN."},
  run:function(v){
    var m=String(v.cidr||"").trim().match(/^(.+)\/(\d{1,3})$/);
    if(!m) return "Enter an IPv6 prefix like 2001:db8:1234::/48 — the address, a slash, and a prefix from 0 to 128.";
    var g=ip6Groups(m[1]), p=parseInt(m[2],10);
    if(!g) return "That address part is not valid IPv6. Eight groups of hex, and :: may appear only once — for example 2001:db8:1234::/48.";
    if(p<0||p>128) return "An IPv6 prefix runs from /0 to /128. /64 is one normal LAN, /56 or /48 a typical home or office delegation.";
    var first=[], last=[];
    for(var i=0;i<8;i++){
      var bits=i*16;
      if(p>=bits+16){ first.push(g[i]); last.push(g[i]); }
      else if(p<=bits){ first.push(0); last.push(65535); }
      else { var mask=(65535<<(16-(p-bits)))&65535;
        first.push(g[i]&mask); last.push((g[i]&mask)|(~mask&65535)); }
    }
    var total=pow2String(128-p);
    var subnets=p<64?commaString(pow2String(64-p))+" separate /64 networks fit inside":
      p===64?"exactly one /64 — one normal LAN":
      "none: this is smaller than a /64, a slice of one LAN, and normal auto-configuration (SLAAC) expects a full /64";
    return "Prefix: "+formatIp6(first)+"/"+p+
      (formatIp6(g)!==formatIp6(first)?"  (you entered an address inside it; the block starts here)":"")+
      "\nFirst address: "+formatIp6(first)+
      "\nLast address: "+formatIp6(last)+
      "\nTotal addresses: "+commaString(total)+scientificString(total)+"  (2^"+(128-p)+")"+
      "\n/64 subnets: "+subnets+
      "\n\nIn plain words: "+(p<=48?"a provider-sized block. Plan one /64 per LAN, VLAN or site and the addresses will never be the problem.":
        p<64?"a healthy home or office delegation — one /64 per network, with spares.":
        p===64?"one ordinary network, the size every phone and laptop expects.":
        "a special-purpose slice, fine for a point-to-point link or a single host, not for a room full of devices."); }}; },
reverseDnsName:function(){ return {btn:"Generate the reverse name",
  note:"Generator only: nothing is looked up and no address leaves this device. The live Reverse DNS (PTR) Lookup is in the tool library.",
  fields:[["ip","IPv4 or IPv6 address","text","203.0.113.10"]],
  info:{what:"Reverse DNS asks the opposite question — not which address a name has, but which name an address claims. The question is asked under a special reversed name: in-addr.arpa for IPv4, ip6.arpa for IPv6, one hex digit at a time. This builds that name exactly.",
    how:"Paste one address. The worked example 203.0.113.10 becomes 10.113.0.203.in-addr.arpa; try 2001:db8::1 to see the long ip6.arpa form. Copy result copies the reverse name only.",
    limits:"A name existing on paper does not mean a PTR record exists. Only the owner of the address block — usually the ISP or hosting company, not the domain owner — can set the PTR, which is why home connections rarely get one and mail servers ask the provider."},
  run:function(v){
    var s=String(v.ip||"").trim(), name, kind, extra="";
    if(!s) return "Enter one IPv4 or IPv6 address — for example 203.0.113.10 or 2001:db8::1.";
    if(s.indexOf(":")>=0){
      var g=ip6Groups(s);
      if(!g) return "That is not a valid IPv6 address. Eight groups of hex, and :: may appear only once — for example 2001:db8::1.";
      name=g.map(function(x){ return x.toString(16).padStart(4,"0"); }).join("")
        .split("").reverse().join(".")+".ip6.arpa";
      kind="IPv6";
    } else {
      if(ipInt(s)===null) return "That is not a valid IPv4 address. Four numbers from 0 to 255 — for example 203.0.113.10.";
      var p=s.split(".").map(Number);
      name=p.slice().reverse().join(".")+".in-addr.arpa";
      kind="IPv4";
      if(p[0]===10||p[0]===127||(p[0]===192&&p[1]===168)||(p[0]===172&&p[1]>=16&&p[1]<=31))
        extra="\nThis is a private or local address, so its reverse name only means anything inside your own network's DNS — the public internet has never heard of it.";
    }
    return {text:"Reverse name ("+kind+"):\n"+name+
      "\n\nA PTR record would sit at that name and answer with a hostname. Only the owner of the address block can publish it — for a home line that is the ISP, for a server the hosting company — so ask them, rather than editing your domain's DNS and waiting."+extra+
      "\n\nCopy result copies the reverse name only.", copy:name}; }}; },
dnsRecordBuilder:function(){ return {btn:"Build the record",
  note:"Builder only: no live lookup is made and nothing is published. It formats and checks a record on this device; your DNS provider's panel is where it becomes real.",
  fields:[["type","Record type","select","A",["A","AAAA","CNAME","MX","TXT","NS","SRV"]],
  ["name","Name (@ for the domain itself)","text","www"],
  ["value","Value","text","192.0.2.10"],
  ["ttl","TTL (seconds)","number",3600]],
  info:{what:"DNS records are small typed answers: A and AAAA give addresses, CNAME is an alias, MX routes mail, TXT carries proof and policy, NS names the servers in charge, and SRV finds a service and its port. This writes the zone-file line correctly and says what it means.",
    how:"Pick the type, then the name and value. The worked example makes www 3600 IN A 192.0.2.10. Formats worth knowing: MX takes “10 mail.example.com” (priority, then server), SRV takes “10 5 5060 sip.example.com” (priority, weight, port, target), and @ means the domain itself. Copy result copies the record line only.",
    limits:"Panels differ — some want the name without the domain, some add the trailing dot for you — so compare with a record that already works. TTL is how long the old answer may be cached, so lower it a day before a planned move, not during the emergency."},
  run:function(v){
    var type=v.type, name=String(v.name||"").trim(), value=String(v.value||"").trim();
    function isHost(s){
      if(!s||s.length>253||/[\s\/:]/.test(s)) return false;
      var t=s.replace(/\.$/,"");
      return t.split(".").every(function(l){
        return l.length>=1&&l.length<=63&&/^[a-z0-9_*]([a-z0-9_-]*[a-z0-9_])?$/i.test(l); });
    }
    function fqdn(s){ return /\.$/.test(s)?s:s+"."; }
    if(!name) return "Enter a name — www, mail, _dmarc, or @ for the domain itself.";
    if(name!=="@"&&!isHost(name)) return "“"+name+"” is not a valid DNS name. Letters, numbers, hyphens and underscores in labels, no spaces — for example www or _sip._tcp, or @ for the domain itself.";
    if(!value) return "Enter the value for the "+type+" record — an address for A or AAAA, a hostname for CNAME, MX, NS or SRV, text for TXT.";
    if(!isFinite(v.ttl)||Math.floor(v.ttl)!==v.ttl||v.ttl<0||v.ttl>604800)
      return "TTL must be a whole number of seconds from 0 to 604800. 300 is five minutes, 3600 one hour, 86400 a day.";
    var data, meaning, mistake, parts=value.split(/\s+/);
    if(type==="A"){
      if(ipInt(value)===null) return "An A record needs an IPv4 address like 192.0.2.10 — not a hostname. For a hostname, the record you want is probably CNAME.";
      data=value;
      meaning="When somebody asks for "+name+", DNS answers with the IPv4 address "+value+".";
      mistake="Common mistake: pasting a hostname or a URL with https:// into an A record, or forgetting the second record — www and @ are different names and usually both need answers.";
    } else if(type==="AAAA"){
      var g=ip6Groups(value);
      if(!g) return "An AAAA record needs an IPv6 address like 2001:db8::10. If the server has no real IPv6, publish no AAAA at all — a guessed one breaks the site for IPv6 visitors only, which is miserable to debug.";
      data=formatIp6(g);
      meaning="When somebody asks for "+name+" over IPv6, DNS answers with "+data+".";
      mistake="Common mistake: copying an example IPv6 address, or leaving a stale AAAA behind after moving servers. Test the address answers before publishing it.";
    } else if(type==="CNAME"){
      if(name==="@") return "Plain DNS does not allow a CNAME at @, the domain itself, because the apex must also hold NS and other records. Use A/AAAA records there, or your provider's ALIAS/ANAME feature if it offers one.";
      if(!isHost(value)||ipInt(value)!==null) return "A CNAME points at another hostname like example.com — never at an IP address. For an address, use A or AAAA.";
      data=fqdn(value);
      meaning=name+" is an alias: DNS restarts the question at "+value+" and returns whatever that name answers.";
      mistake="Common mistake: adding MX or TXT beside a CNAME on the same name. A CNAME must be the only record on its name, which is why mail verification text usually goes on a different name.";
    } else if(type==="MX"){
      var pri=10, host=value;
      if(parts.length===2&&/^\d+$/.test(parts[0])){ pri=parseInt(parts[0],10); host=parts[1]; }
      else if(parts.length!==1) return "An MX value is a priority and a mail server hostname, like “10 mail.example.com” — or just the hostname and priority 10 is assumed.";
      if(pri>65535) return "MX priority runs from 0 to 65535, and lower is tried first. 10, 20, 30 leaves room to insert servers later.";
      if(!isHost(host)||ipInt(host)!==null) return "An MX record points at a mail server hostname like mail.example.com, never at an IP address and never at a CNAME.";
      data=pri+" "+fqdn(host);
      meaning="Mail for "+(name==="@"?"the domain":name)+" goes to "+host+", priority "+pri+" — lower priorities are tried first.";
      mistake="Common mistake: pointing MX at an IP or a CNAME, or deleting the old provider's MX before the new mailbox exists. Mail is the record to change last and check first.";
    } else if(type==="TXT"){
      var clean=value.replace(/^"|"$/g,""), chunks=[];
      for(var i=0;i<clean.length;i+=255)
        chunks.push('"'+clean.slice(i,i+255).replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"');
      data=chunks.join(" ");
      meaning="A text answer other systems read as proof or policy — SPF, DKIM, DMARC and domain verification all live here."+
        (chunks.length>1?" Yours is over 255 characters, so it is split into "+chunks.length+" quoted strings, which DNS joins back together.":"");
      mistake="Common mistake: two SPF records on one name, which invalidates both, or letting a panel add a second pair of quotes. One SPF record, edited, never a second one beside it.";
    } else if(type==="NS"){
      if(!isHost(value)||ipInt(value)!==null) return "An NS record names a DNS server hostname like ns1.example.net — not an IP address.";
      data=fqdn(value);
      meaning=value+" is one of the servers in charge of answering for "+(name==="@"?"this domain":name)+".";
      mistake="Common mistake: changing NS records at the wrong place. The set that matters is at the registrar; editing NS inside a zone nobody is sent to changes nothing, slowly.";
    } else {
      if(parts.length!==4||!/^\d+$/.test(parts[0])||!/^\d+$/.test(parts[1])||!/^\d+$/.test(parts[2]))
        return "An SRV value is four pieces — priority, weight, port, target — like “10 5 5060 sip.example.com”. The name usually looks like _sip._tcp.";
      var port=parseInt(parts[2],10);
      if(parseInt(parts[0],10)>65535||parseInt(parts[1],10)>65535||port<1||port>65535)
        return "SRV priority and weight run 0 to 65535 and the port 1 to 65535 — check the numbers against the service's own instructions.";
      if(parts[3]!=="."&&(!isHost(parts[3])||ipInt(parts[3])!==null))
        return "The SRV target is a hostname like sip.example.com, not an IP address. A single dot means the service is deliberately not offered.";
      data=parts[0]+" "+parts[1]+" "+port+" "+(parts[3]==="."?".":fqdn(parts[3]));
      meaning="The service at "+name+" lives on "+parts[3]+" port "+port+", priority "+parts[0]+", weight "+parts[1]+" for sharing load between equals.";
      mistake="Common mistake: forgetting the underscores in the name (_sip._tcp, not sip.tcp), or pointing the target at a CNAME.";
    }
    var line=name+" "+v.ttl+" IN "+type+" "+data;
    return {text:line+"\n\n"+meaning+"\nTTL "+v.ttl+" seconds: other resolvers may keep the old answer that long.\n\n"+
      mistake+"\n\nCopy result copies the record line only.", copy:line}; }}; },
wallLoss:function(){ return {btn:"Estimate the loss",
  note:"Estimate only: a browser cannot read your signal in dBm, scan the air or see the walls. This is textbook attenuation on numbers you enter.",
  fields:[["band","Band","select","5 GHz",["2.4 GHz","5 GHz","6 GHz"]],
  ["dist","Distance from router (metres)","number",10],
  ["light","Light / drywall walls","number",1],
  ["brick","Brick walls","number",1],
  ["concrete","Reinforced concrete walls","number",0],
  ["metal","Metal doors, mirrors or big appliances in the way","number",0],
  ["floors","Floors between router and you","number",0]],
  info:{what:"Distance costs signal politely; walls take it in lumps, and higher bands pay more per wall. This adds open-air loss for the distance to typical material losses, so a dead room stops being a mystery and becomes arithmetic.",
    how:"Walk the straight line from router to chair and count what it crosses. The worked example — 5 GHz, 10 metres, one light wall and one brick wall — loses about 16 dB to the walls alone and lands near −62 dBm — good, with little margin for one more wall.",
    limits:"Material numbers are middling textbook values and real walls vary with thickness, steel, moisture and angle, so read the answer as plus or minus about 8 dB. It assumes a typical router and says nothing about neighbours' noise. The measured room test on this site always beats the estimate."},
  run:function(v){
    var counts=[v.light,v.brick,v.concrete,v.metal,v.floors];
    if(!pos(v.dist)||v.dist>200) return "Enter the distance in metres, above zero and up to 200 — for example 10.";
    if(counts.some(function(c){ return !isFinite(c)||c<0||c>20||Math.floor(c)!==c; }))
      return "Wall and floor counts must be whole numbers from 0 to 20. Zero is a fine answer — an open room is the point of the comparison.";
    var T={"2.4 GHz":{mhz:2400,light:3,brick:8,concrete:12,metal:15,floor:12},
      "5 GHz":{mhz:5000,light:4,brick:12,concrete:18,metal:20,floor:18},
      "6 GHz":{mhz:6000,light:5,brick:14,concrete:22,metal:25,floor:22}}[v.band];
    if(!T) return "Pick a band first.";
    var air=20*Math.log10(v.dist)+20*Math.log10(T.mhz)-27.55;
    var rows=[["Light / drywall walls",v.light,T.light],["Brick walls",v.brick,T.brick],
      ["Reinforced concrete walls",v.concrete,T.concrete],["Metal / mirrors / appliances",v.metal,T.metal],
      ["Floors",v.floors,T.floor]];
    var walls=rows.reduce(function(s,r){ return s+r[1]*r[2]; },0);
    var total=air+walls, est=Math.round(20-total);
    var verdict=est>=-55?"strong — near the band's full speed, if the street is quiet":
      est>=-65?"good — fast and stable for calls, games and 4K":
      est>=-70?"usable — fine for video and calls, thin margin for fast games":
      est>=-75?"weak — slower rates, retries, and evening drops":
      est>=-82?"very weak — expect buffering and disconnects":
      "a dead spot — the connection may show bars and still do nothing";
    return "Walls and floors add about "+n2(walls)+" dB of loss on "+v.band+
      "\nDistance in open air ("+n2(v.dist)+" m): "+n2(air)+" dB · total path loss about "+n2(total)+" dB"+
      "\nEstimated signal: roughly "+est+" dBm, plus or minus 8 — "+verdict+"."+
      (walls?"\n\nWhere it went:\n"+rows.filter(function(r){ return r[1]>0; })
        .map(function(r){ return r[0]+": "+r[1]+" × "+r[2]+" dB = "+(r[1]*r[2])+" dB"; }).join("\n"):"\n\nNo walls counted — this is the open-air best case other rooms are compared with.")+
      "\n\nEvery 3 dB is half the power, so one concrete wall can cost more than doubling the distance. Move-router tips, in order: high, open and central; out of cabinets and away from mirrors, fish tanks and the TV; one less wall beats one more antenna; 2.4 GHz for the far room, 5 or 6 GHz near the router; then a cable or a mesh node halfway, never an extender inside the dead room. Measure the room here before and after — the estimate explains, the test decides."; }}; }
};

window.WSP_CATALOG_ENGINES=ENGINES;

/* ---------------- hub UI: search, chips, pages, detail ----------------
   Hub-and-spoke, never a dump: the homepage shows the test, instant
   search, top tools and ten hubs. This catalog renders 24 entries at a
   time, whatever the filter says. */
var root=$("tool-catalog");
if(!root) return;
var PAGE=24, state={q:"",status:"",part:"",cat:"",page:0}, recent=[], pinned=[];
var grid=$("catGrid"), detail=$("catDetail"), search=$("catSearch"),
    catSel=$("catCategory"), countEl=$("catResultCount");

function el(tag,cls,text){ var e=document.createElement(tag); if(cls)e.className=cls;
  if(text!=null)e.textContent=text; return e; }
function badge(e){ return el("span","catbadge cat-"+e.s,STATUS[e.s]); }
function subsequence(q,s){ var i=0; for(var j=0;j<s.length&&i<q.length;j++) if(s[j]===q[i]) i++; return i===q.length; }
var ALIAS={sust:"slow",masla:"fix",theek:"fix",bhool:"password",band:"outage",
  shikayat:"complaint",hisaab:"calculator",hisab:"calculator",mehman:"guest",
  kamzor:"slow",dair:"time",karo:"",karen:"",check:"",wifi:"wi-fi"};
function tokensOf(q){
  return q.toLowerCase().split(/\s+/).filter(Boolean).map(function(t){
    return ALIAS[t]!=null?ALIAS[t]:t; }).filter(Boolean);
}
function near(t,title){ /* one-typo tolerance against title words */
  return title.split(/[^a-z0-9]+/).some(function(w){
    if(Math.abs(w.length-t.length)>1||t.length<4) return false;
    var d=0,i=0,j=0;
    while(i<t.length&&j<w.length){ if(t[i]===w[j]){i++;j++;}
      else{ d++; if(d>1) return false; if(t.length>w.length)i++; else if(w.length>t.length)j++; else {i++;j++;} } }
    return d+Math.abs(t.length-i)+Math.abs(w.length-j)<=1;
  });
}
function score(e,tokens){
  var s=0, title=e.title.toLowerCase();
  for(var i=0;i<tokens.length;i++){ var t=tokens[i];
    if(e.key.toLowerCase()===t||String(e.id)===t) s+=100;
    else if(title.indexOf(t)>=0) s+=30;
    else if(e.hay.indexOf(t)>=0) s+=12;
    else if(near(t,title)) s+=8;
    else if(t.length>2&&subsequence(t,title)) s+=4;
    else return -1;
  }
  return s+(e.s==="live"||e.s==="calc"?3:1)+(e.pri<999?6:0);
}
function filtered(){
  var tokens=tokensOf(state.q);
  var list=ENTRIES.filter(function(e){
    return (!state.status||(state.status==="pinned"?pinned.indexOf(e.id)>=0:e.s===state.status))
      &&(!state.part||e.part===state.part)&&(!state.cat||e.hub===state.cat);
  });
  if(tokens.length){
    list=list.map(function(e){ return {e:e,s:score(e,tokens)}; })
      .filter(function(x){ return x.s>=0; })
      .sort(function(a,b){ return b.s-a.s||a.e.id-b.e.id; })
      .map(function(x){ return x.e; });
  }
  else list=list.slice().sort(function(a,b){ return a.pri-b.pri||a.id-b.id; });
  return list;
}
window.WSP_CATALOG_FIND=function(q){
  var tokens=tokensOf(q||""); if(!tokens.length) return [];
  return ENTRIES.map(function(e){ return {e:e,s:score(e,tokens)}; })
    .filter(function(x){ return x.s>=0; })
    .sort(function(a,b){ return b.s-a.s||a.e.pri-b.e.pri||a.e.id-b.e.id; })
    .map(function(x){ return x.e; });
};
function remember(e){
  recent=[e.id].concat(recent.filter(function(id){ return id!==e.id; })).slice(0,5);
  renderRecent();
}
function renderRecent(){
  var dr=$("menuRecent");
  if(dr){ dr.innerHTML="";
    var dids=pinned.slice(0,5).concat(recent.filter(function(id){ return pinned.indexOf(id)<0; })).slice(0,5);
    dr.hidden=!dids.length;
    dids.forEach(function(id){ var e=ENTRIES.filter(function(x){ return x.id===id; })[0]; if(!e) return;
      var b=el("button","",(pinned.indexOf(id)>=0?"★ ":"")+e.title); b.type="button";
      b.addEventListener("click",function(){ if(typeof closeMenu==="function") closeMenu(false);
        window.WSP_CATALOG_OPEN({id:e.id}); }); dr.appendChild(b); });
  }
  var box=$("catRecent"); if(!box) return; box.innerHTML="";
  var ids=pinned.concat(recent.filter(function(id){ return pinned.indexOf(id)<0; })).slice(0,8);
  box.hidden=!ids.length; if(!ids.length) return;
  box.appendChild(el("b","","Pinned & recent (this visit): "));
  ids.forEach(function(id){ var e=ENTRIES.filter(function(x){ return x.id===id; })[0]; if(!e) return;
    var b=el("button","catchip",(pinned.indexOf(id)>=0?"★ ":"")+e.title); b.type="button";
    b.addEventListener("click",function(){ openDetail(e,true); }); box.appendChild(b); });
}
function render(){
  var list=filtered(), pages=Math.max(1,Math.ceil(list.length/PAGE));
  state.page=Math.max(0,Math.min(state.page,pages-1));
  countEl.textContent=!list.length?"":state.q?"Matching tools":
    state.status==="pinned"?"Your pinned tools":(state.cat||"Popular first, then everything else");
  var head=$("catHead"); if(head) head.textContent=state.cat||"Tool Library";
  var cr=$("catCrumb");
  if(cr){ cr.innerHTML="";
    [["Home",function(){ goTarget("test"); }],
     ["Tool Library",function(){ state={q:"",status:"",part:"",cat:"",page:0}; syncControls(); render(); }]]
     .concat(state.cat?[[state.cat,null]]:[]).forEach(function(c,i){
      if(i) cr.appendChild(el("span",""," › "));
      if(c[1]){ var b=el("a","catcrumblink",c[0]); b.href=c[0]==="Home"?"#test":"#tool-catalog";
        b.addEventListener("click",function(ev){ ev.preventDefault(); c[1](); }); cr.appendChild(b); }
      else cr.appendChild(el("span","here",c[0])); });
  }
  $("catPage").textContent=(state.page+1)+" / "+pages;
  $("catPrev").disabled=state.page===0; $("catNext").disabled=state.page>=pages-1;
  grid.innerHTML="";
  if(!list.length){
    grid.appendChild(el("p","catnone",state.q
      ? "No tool matched \u2018"+state.q+"\u2019. Try: Ping, Router Login, WiFi QR, Bufferbloat, or Download Time."
      : "Nothing here yet. Choose All, or pin a tool first."));
    var ba=el("button","ghost","Browse All Categories"); ba.type="button";
    ba.addEventListener("click",function(){ state={q:"",status:"",part:"",cat:"",page:0}; syncControls(); render(); });
    grid.appendChild(ba); return; }
  var frag=document.createDocumentFragment();
  list.slice(state.page*PAGE,state.page*PAGE+PAGE).forEach(function(e){
    var card=el("article","catcard");
    var top=el("div","cattop"); top.appendChild(badge(e)); card.appendChild(top);
    card.appendChild(el("h3","",e.title));
    card.appendChild(el("p","catdesc",e.desc));
    var b=el("button","ghost catopen","Open tool"); b.type="button";
    b.addEventListener("click",function(){ openDetail(e,true); });
    card.appendChild(b); frag.appendChild(card);
  });
  grid.appendChild(frag);
}
function related(e){
  return ENTRIES.filter(function(x){ return x.id!==e.id&&x.hub===e.hub; })
    .sort(function(a,b){ var w=function(x){ return (x.cat===e.cat?0:2)+(x.s==="guide"?1:0); };
      return w(a)-w(b)||a.pri-b.pri||Math.abs(a.id-e.id)-Math.abs(b.id-e.id); }).slice(0,6);
}
function goTarget(t){
  var n=$(t); if(!n) return;
  if(window.__wspReveal) window.__wspReveal(n);
  try{ history.replaceState(null,"","#"+t); }catch(err){}
  n.scrollIntoView({behavior:"instant",block:"start"});
}
function engineForm(e,box){
  var def=ENGINES[e.e]&&ENGINES[e.e](e.p||{});
  if(!def){ box.appendChild(el("p","","This tool could not load. Please close it and try again.")); return; }
  if(def.note) box.appendChild(el("p","catnote",def.note));
  var form=el("div","catform"), inputs={};
  (def.fields||[]).forEach(function(f){
    var wrap=el("label","catfield"); wrap.appendChild(el("span","",f[1]));
    var input;
    if(f[2]==="select"){ input=document.createElement("select");
      f[4].forEach(function(o){ var op=el("option","",o); op.value=o; input.appendChild(op); }); input.value=f[3]; }
    else if(f[2]==="textarea"){ input=document.createElement("textarea"); input.value=f[3]||""; input.rows=3; }
    else { input=document.createElement("input"); input.type=f[2]; input.value=f[3]==null?"":f[3];
      if(f[2]==="number"){ input.step="any"; input.inputMode="decimal"; } }
    input.setAttribute("aria-label",f[1]); inputs[f[0]]={input:input,type:f[2]};
    wrap.appendChild(input); form.appendChild(wrap);
  });
  var out=el("div","toolout catout"); out.setAttribute("role","status"); out.setAttribute("aria-live","polite");
  if(def.info) out.textContent="A worked example is already filled in. Press “"+(def.btn||"Run")+"” to see it, or replace the numbers with your own first.";
  var preview=el("div","catpreview"); preview.hidden=true;
  var lastCopy="";
  var btn=el("button","ghost",def.btn||"Run"); btn.type="button";
  var copyBtn=el("button","ghost","Copy result"); copyBtn.type="button";
  var copyNote=el("span","catcopynote"); copyNote.setAttribute("role","status"); copyNote.setAttribute("aria-live","polite");
  btn.addEventListener("click",async function(){
    var v={}; Object.keys(inputs).forEach(function(k){
      v[k]=inputs[k].type==="number"?parseFloat(inputs[k].input.value):inputs[k].input.value; });
    btn.disabled=true; copyNote.textContent="";
    try{ var r=await def.run(v,out,e);
      if(r!=null){
        var obj=(typeof r==="object")?r:{text:r};
        out.textContent=obj.text; lastCopy=obj.copy||obj.text;
        if(def.preview&&obj.preview){ preview.hidden=false; def.preview(v,preview,obj.preview); }
        else preview.hidden=true;
      } else lastCopy=out.textContent||"";
    }
    catch(err){ out.textContent="That could not be calculated. Check the values and try again."; lastCopy=""; preview.hidden=true; }
    btn.disabled=false;
  });
  copyBtn.addEventListener("click",function(){
    var text=lastCopy||"";
    if(!text){ copyNote.textContent="Run the tool first, then copy."; return; }
    function done(){ copyNote.textContent="Copied."; }
    function fallback(){
      var ta=document.createElement("textarea"); ta.value=text;
      ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta);
      ta.select(); try{ document.execCommand("copy"); done(); }
      catch(err){ copyNote.textContent="Copy was blocked here — select the result text instead."; }
      ta.remove();
    }
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    else fallback();
  });
  var row=el("div","catbtnrow"); row.appendChild(btn); row.appendChild(copyBtn); row.appendChild(copyNote);
  box.appendChild(form); box.appendChild(row); box.appendChild(out); box.appendChild(preview);
  if(def.info){
    var info=el("div","catinfo");
    [["What this does",def.info.what],["How to use it",def.info.how],["Honest limits",def.info.limits]]
    .forEach(function(pair){ if(!pair[1]) return;
      info.appendChild(el("h4","",pair[0])); info.appendChild(el("p","",pair[1])); });
    box.appendChild(info);
  }
}
function openDetail(e,scroll){
  remember(e); detail.innerHTML=""; detail.hidden=false;
  var crumb=el("nav","catcrumb"); crumb.setAttribute("aria-label","Breadcrumb");
  [["Home",function(){ goTarget("test"); }],
   ["Tool Library",function(){ state={q:"",status:"",part:"",cat:"",page:0}; syncControls(); render(); }],
   [e.hub,function(){ state.part=""; state.cat=e.hub; state.page=0; syncControls(); render(); }]
  ].forEach(function(c,i){
    if(i) crumb.appendChild(el("span",""," › "));
    var b=el("a","catcrumblink",c[0]); b.href=c[0]==="Home"?"#test":"#tool-catalog";
    b.addEventListener("click",function(ev){ ev.preventDefault(); c[1](); }); crumb.appendChild(b);
  });
  crumb.appendChild(el("span",""," \u203a "));
  var here=el("span","here",e.title); here.setAttribute("aria-current","page"); crumb.appendChild(here);
  detail.appendChild(crumb);
  var head=el("div","cattop"); head.appendChild(badge(e));
  var pin=el("button","catchip",pinned.indexOf(e.id)>=0?"★ Pinned":"☆ Pin"); pin.type="button";
  pin.addEventListener("click",function(){
    pinned=pinned.indexOf(e.id)>=0?pinned.filter(function(id){ return id!==e.id; }):pinned.concat(e.id);
    pin.textContent=pinned.indexOf(e.id)>=0?"★ Pinned":"☆ Pin"; renderRecent();
  });
  head.appendChild(pin); detail.appendChild(head);
  detail.appendChild(el("h3","catdetailtitle",e.title));
  detail.appendChild(el("p","catdesc",e.desc));
  if(e.note) detail.appendChild(el("p","catnote",e.note));
  var box=el("div","cattoolbox");
  if(e.e){ engineForm(e,box); }
  else if(e.s==="guide"){
    var body=GUIDES[e.sid?"S"+e.sid:e.id];
    if(body) body.split("\n").forEach(function(line){ box.appendChild(el("p","",line)); });
    if(e.t){ var gb=el("button","ghost","Open the full guide on this site"); gb.type="button";
      gb.addEventListener("click",function(){ goTarget(e.t); }); box.appendChild(gb); }
    if(!body&&!e.t) box.appendChild(el("p","",e.desc));
  } else if(e.t){
    var tb=el("button","ghost","Open the working tool"); tb.type="button";
    tb.addEventListener("click",function(){ goTarget(e.t); }); box.appendChild(tb);
  }
  detail.appendChild(box);
  var read=el("div","catread");
  read.appendChild(el("h4","","How to read this"));
  var ul=el("ul","");
  (e.s==="guide"
    ? ["Written guidance, with rules of thumb named as rules of thumb.",
       "Your own measured test beats any general advice, including this.",
       "Change one thing at a time, so you know what helped."]
    : ["The result comes from numbers you enter or a measurement on your own connection.",
       "Starting values are examples — replace them with yours.",
       "One test is one moment; time of day and other users change it.",
       "Lower ping and jitter are better; higher speed is better."])
    .forEach(function(t){ ul.appendChild(el("li","",t)); });
  read.appendChild(ul);
  read.appendChild(el("h4","","Next step"));
  read.appendChild(el("p","","Change one thing only, then measure again at the top of this site. Before-and-after numbers end arguments."));
  detail.appendChild(read);
  var faq=el("div","catfaq"); faq.appendChild(el("h4","","Common questions"));
  [["Do I need an account or an app?","No. This runs in your browser, free, with no sign-up."],
   ["Is the result real?","It is measured on your connection or calculated from the numbers you enter — never a made-up score. Honest limits are named on the tool itself."],
   ["Why can another site show a different number?","Different server, different moment, different method. Compare tests taken the same way, in the same place."]]
   .forEach(function(q){ faq.appendChild(el("h4","",q[0])); faq.appendChild(el("p","",q[1])); });
  detail.appendChild(faq);
  var rel=related(e);
  if(rel.length){
    detail.appendChild(el("h4","","Related tools"));
    var row=el("div","catrelated");
    rel.forEach(function(r){ var b=el("button","catchip",r.title+" · "+STATUS[r.s]); b.type="button";
      b.addEventListener("click",function(){ openDetail(r,true); }); row.appendChild(b); });
    detail.appendChild(row);
  }
  if(scroll) detail.scrollIntoView({behavior:"instant",block:"start"});
}
function syncControls(){
  search.value=state.q; fillCategories(); catSel.value=state.cat;
  document.querySelectorAll("[data-cat-status]").forEach(function(b){
    b.setAttribute("aria-pressed",b.getAttribute("data-cat-status")===state.status?"true":"false"); });
}
function fillCategories(){
  var cats=HUBS.filter(function(h){ return ENTRIES.some(function(e){ return e.hub===h; }); });
  catSel.innerHTML=""; var all=el("option","","All categories"); all.value=""; catSel.appendChild(all);
  cats.forEach(function(c){ var o=el("option","",c); o.value=c; catSel.appendChild(o); });
  if(cats.indexOf(state.cat)<0) state.cat=""; catSel.value=state.cat;
}
/* controls */
fillCategories();
var debounce=null;
search.addEventListener("input",function(){
  clearTimeout(debounce);
  debounce=setTimeout(function(){ state.q=search.value.trim(); state.page=0;
    /* this box promises to search all tools: a query must not stay
       trapped inside the last category or part the visitor opened */
    if(state.q&&(state.part||state.cat)){ state.part=""; state.cat=""; var raw=search.value; syncControls(); search.value=raw; }
    render(); },90);
});
catSel.addEventListener("change",function(){ state.cat=catSel.value; state.page=0; render(); });
document.querySelectorAll("[data-cat-status]").forEach(function(b){
  b.addEventListener("click",function(){
    state.status=b.getAttribute("data-cat-status")||""; state.page=0; syncControls(); render(); });
});
$("catPrev").addEventListener("click",function(){ state.page--; render(); });
$("catNext").addEventListener("click",function(){ state.page++; render(); });
var clearBtn=$("catClear");
if(clearBtn) clearBtn.addEventListener("click",function(){
  state={q:"",status:"",part:"",cat:"",page:0}; syncControls(); render(); search.focus(); });

/* ---------------- Ctrl+K command palette ---------------- */
var pal=$("catPalette"), palInput=$("catPalInput"), palList=$("catPalList"), palResults=[], palActive=0;
function palRender(){
  var q=palInput.value.trim(), tokens=tokensOf(q);
  palList.innerHTML=""; palResults=[];
  function add(e){
    var i=palResults.length; palResults.push(e);
    var b=el("button","catpalitem"+(i===palActive?" active":"")); b.type="button";
    b.appendChild(el("span","catpaltitle",e.title)); b.appendChild(badge(e));
    b.addEventListener("click",function(){ palChoose(e); });
    palList.appendChild(b);
  }
  if(tokens.length){
    var hits=window.WSP_CATALOG_FIND(q).slice(0,12);
    if(!hits.length){
      palList.appendChild(el("p","catnone","No tool matched \u2018"+q+"\u2019. Try: Ping, Router Login, WiFi QR, Bufferbloat, or Download Time."));
      var ba=el("button","ghost","Browse All Categories"); ba.type="button";
      ba.addEventListener("click",function(){ closePalette(false); window.WSP_CATALOG_OPEN({}); });
      palList.appendChild(ba); return;
    }
    palActive=Math.max(0,Math.min(palActive,hits.length-1));
    hits.forEach(add); return;
  }
  /* before typing: pinned, recent, then popular */
  var seen={};
  function section(label,ids){
    var list=ids.map(function(id){ return ENTRIES.filter(function(x){ return x.id===id; })[0]; })
      .filter(function(e){ return e&&!seen[e.id]; }).slice(0,5);
    if(!list.length) return;
    palList.appendChild(el("p","palsection",label));
    list.forEach(function(e){ seen[e.id]=1; add(e); });
  }
  section("Pinned",pinned); section("Recent",recent);
  section("Popular",ENTRIES.slice().sort(function(a,b){ return a.pri-b.pri||a.id-b.id; })
    .slice(0,6).map(function(e){ return e.id; }));
  palActive=Math.max(0,Math.min(palActive,Math.max(0,palResults.length-1)));
  Array.prototype.forEach.call(palList.querySelectorAll(".catpalitem"),function(b,i){
    b.classList.toggle("active",i===palActive); });
}
function palChoose(e){
  closePalette(false); window.WSP_CATALOG_OPEN({}); openDetail(e,true);
}
var palOpener=null;
function openPalette(){ if(!pal) return; palOpener=document.activeElement; pal.hidden=false; palInput.value=""; palActive=0; palRender(); palInput.focus(); }
function closePalette(refocus){
  if(!pal || pal.hidden) return;
  pal.hidden=true;
  /* Esc / close hands focus back to whatever opened the search */
  if(refocus!==false && palOpener && palOpener.focus) palOpener.focus();
  palOpener=null;
}
if(pal){
  palInput.addEventListener("input",function(){ palActive=0; palRender(); });
  pal.addEventListener("keydown",function(ev){
    if(ev.key==="Escape"){ ev.preventDefault(); closePalette(); }
    else if(ev.key==="Tab"){
      /* keep keyboard focus inside the open search until it closes */
      var f=Array.prototype.filter.call(
        pal.querySelectorAll('a[href],button:not([disabled]),select,input'),
        function(n){ return n.getClientRects().length; });
      if(!f.length) return;
      var first=f[0], last=f[f.length-1];
      if(ev.shiftKey && document.activeElement===first){ ev.preventDefault(); last.focus(); }
      else if(!ev.shiftKey && document.activeElement===last){ ev.preventDefault(); first.focus(); }
    }
    else if(ev.key==="ArrowDown"){ ev.preventDefault(); palActive++; palRender(); }
    else if(ev.key==="ArrowUp"){ ev.preventDefault(); palActive--; palRender(); }
    else if(ev.key==="Enter"&&palResults[palActive]){ ev.preventDefault(); palChoose(palResults[palActive]); }
  });
  pal.addEventListener("click",function(ev){ if(ev.target===pal) closePalette(); });
  var pc=$("catPalClose"); if(pc) pc.addEventListener("click",closePalette);
}
window.WSP_CATALOG_PALETTE=openPalette;
window.WSP_CATALOG_OPEN=function(opts){
  opts=opts||{};
  var acc=document.querySelector('[data-acc="tool-catalog"]');
  if(acc){ acc.classList.add("acc-shown"); acc.open=true; }
  if(opts.cat){ state={q:"",status:"",part:opts.part||"",cat:opts.cat,page:0}; }
  if(opts.q!=null){ state.q=opts.q; state.page=0; }
  if(opts.status!=null){ state.status=opts.status; state.page=0; }
  syncControls(); render();
  if(opts.id){ var e=ENTRIES.filter(function(x){ return x.id===opts.id; })[0]; if(e) openDetail(e,true); }
  else if(opts.scroll!==false) (acc||root).scrollIntoView({behavior:"instant",block:"start"});
  if(opts.focus) search.focus();
};
render(); renderRecent();
})();
