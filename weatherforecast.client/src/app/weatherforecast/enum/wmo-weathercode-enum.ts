export enum WmoWeathercodeEnum {
  // 00–49: No precipitation at the station at the time of observation
  // 00-03: Change of state of sky
  CloudDevelopmentNotObservable = 0,
  CloudsDissolving = 1,
  StateOfSkyUnchanged = 2,
  CloudsDeveloping = 3,

  // 04-09: Haze, dust, sand or smoke
  VisibilityReducedBySmoke = 4,
  Haze = 5,
  WidespreadDustInSuspension = 6,
  DustOrSandRaisedByWind = 7,
  WellDevelopedDustWhirls = 8,
  DuststormOrSandstormInSight = 9,

  // 10-19: Mist, suffusion, lightning, precipitation in sight
  Mist = 10,
  PatchesOfShallowFog = 11,
  ContinuousShallowFog = 12,
  LightningVisibleNoThunder = 13,
  PrecipitationInSightNotReachingGround = 14,
  PrecipitationDistantButNotAtStation = 15,
  PrecipitationNearButNotAtStation = 16,
  ThunderstormNoPrecipitationAtStation = 17,
  SquallsAtOrInSightOfStation = 18,
  FunnelCloudAtOrInSightOfStation = 19,

  // 20-29: Precipitation, fog, ice fog or thunderstorm during the preceding hour
  DrizzleOrSnowGrainsPrecedingHour = 20,
  RainPrecedingHour = 21,
  SnowPrecedingHour = 22,
  RainAndSnowOrIcePelletsPrecedingHour = 23,
  FreezingDrizzleOrFreezingRainPrecedingHour = 24,
  ShowerOfRainPrecedingHour = 25,
  ShowerOfSnowOrRainAndSnowPrecedingHour = 26,
  ShowerOfHailOrHailAndRainPrecedingHour = 27,
  FogOrIceFogPrecedingHour = 28,
  ThunderstormPrecedingHour = 29,

  // 30-39: Duststorm, sandstorm, drifting or blowing snow
  SlightOrModerateDuststormDecreased = 30,
  SlightOrModerateDuststormNoChange = 31,
  SlightOrModerateDuststormIncreased = 32,
  SevereDuststormDecreased = 33,
  SevereDuststormNoChange = 34,
  SevereDuststormIncreased = 35,
  SlightOrModerateDriftingSnowLowLevel = 36,
  HeavyDriftingSnowLowLevel = 37,
  SlightOrModerateBlowingSnowHighLevel = 38,
  HeavyBlowingSnowHighLevel = 39,

  // 40-49: Fog or ice fog at the time of observation
  FogInPatches = 40,
  FogThinnedInPastHour = 41,
  FogSkyVisibleNoChange = 42,
  FogSkyObscuredNoChange = 43,
  FogBegunOrThickenedInPastHour = 44,
  FogSkyVisibleBegunOrThickened = 45,
  FogSkyObscuredBegunOrThickened = 46,
  FogDepositingRimeSkyVisible = 47,
  FogDepositingRimeSkyObscured = 48,
  FogInPastHourButNotAtObservation = 49,

  // 50–99: Precipitation at the station at the time of observation
  // 50-59: Drizzle
  SlightIntermittentDrizzle = 50,
  SlightContinuousDrizzle = 51,
  ModerateIntermittentDrizzle = 52,
  ModerateContinuousDrizzle = 53,
  HeavyIntermittentDrizzle = 54,
  HeavyContinuousDrizzle = 55,
  SlightFreezingDrizzle = 56,
  ModerateOrHeavyFreezingDrizzle = 57,
  SlightDrizzleAndRain = 58,
  ModerateOrHeavyDrizzleAndRain = 59,

  // 60-69: Rain
  SlightIntermittentRain = 60,
  SlightContinuousRain = 61,
  ModerateIntermittentRain = 62,
  ModerateContinuousRain = 63,
  HeavyIntermittentRain = 64,
  HeavyContinuousRain = 65,
  SlightFreezingRain = 66,
  ModerateOrHeavyFreezingRain = 67,
  SlightRainAndSnowOrDrizzle = 68,
  ModerateOrHeavyRainAndSnowOrDrizzle = 69,

  // 70-79: Solid precipitation not in showers
  SlightIntermittentSnowfall = 70,
  SlightContinuousSnowfall = 71,
  ModerateIntermittentSnowfall = 72,
  ModerateContinuousSnowfall = 73,
  HeavyIntermittentSnowfall = 74,
  HeavyContinuousSnowfall = 75,
  DiamondDust = 76,
  SnowGrains = 77,
  IsolatedStarLikeSnowCrystals = 78,
  IcePellets = 79,

  // 80-90: Showery precipitation, or precipitation with current/recent thunderstorm
  SlightRainShower = 80,
  ModerateOrHeavyRainShower = 81,
  ViolentRainShower = 82,
  SlightShowerOfRainAndSnow = 83,
  ModerateOrHeavyShowerOfRainAndSnow = 84,
  SlightSnowShower = 85,
  ModerateOrHeavySnowShower = 86,
  SlightShowerOfSnowPelletsOrSmallHail = 87,
  ModerateOrHeavyShowerOfSnowPelletsOrSmallHail = 88,
  SlightShowerOfHail = 89,
  ModerateOrHeavyShowerOfHail = 90,

  // 91-99: Thunderstorms
  SlightRainThunderstormInPastHour = 91,
  ModerateOrHeavyRainThunderstormInPastHour = 92,
  SlightSnowOrHailThunderstormInPastHour = 93,
  ModerateOrHeavySnowOrHailThunderstormInPastHour = 94,
  SlightOrModerateThunderstormWithDuststorm = 95,
  SlightOrModerateThunderstormWithRainOrSnow = 96,
  HeavyThunderstormWithDuststorm = 97,
  ThunderstormSevereWithDuststorm = 98,
  HeavyThunderstormWithRainOrSnow = 99
}
