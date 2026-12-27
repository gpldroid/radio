import type { DirectoryItem } from "./types";

export const LOCAL_COUNTRIES: DirectoryItem[] = ([
  ["United States","US"],["United Kingdom","GB"],["France","FR"],["Germany","DE"],
  ["Spain","ES"],["Italy","IT"],["Canada","CA"],["Australia","AU"],["Brazil","BR"],
  ["Mexico","MX"],["Morocco","MA"],["Netherlands","NL"],["Belgium","BE"],
  ["Switzerland","CH"],["Austria","AT"],["Portugal","PT"],["Ireland","IE"],
  ["Sweden","SE"],["Norway","NO"],["Denmark","DK"],["Finland","FI"],["Poland","PL"],
  ["Ukraine","UA"],["Turkey","TR"],["Russia","RU"],["Japan","JP"],["South Korea","KR"],
  ["India","IN"],["China","CN"],["South Africa","ZA"],["Argentina","AR"],["Chile","CL"],
  ["Colombia","CO"],["Egypt","EG"],["Saudi Arabia","SA"],["United Arab Emirates","AE"],
  ["Tunisia","TN"],["Algeria","DZ"],["Greece","GR"],["Romania","RO"]
] as const).map(([name, iso_3166_1]) => ({ name, iso_3166_1, stationcount: "" }));

export const LOCAL_CATEGORIES: DirectoryItem[] = [
  "pop","rock","jazz","news","classical","electronic","dance","oldies","hits","talk",
  "country","hip-hop","r&b","blues","ambient","chillout","reggae","metal","alternative",
  "indie","disco","house","techno","trance","lounge","folk","soul","latin","world",
  "religious","sports","top 40","80s","90s","arabic","français","instrumental","karaoke"
].map(name => ({ name, stationcount: "" }));
