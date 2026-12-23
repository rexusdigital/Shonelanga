/**
 * Structured data and transparent, deterministic safety-priority rules engine
 * for the Shonelanga Auto Repair Interactive Vehicle Assistant.
 *
 * Runs entirely in the browser with no external API, database, or local storage.
 * Possible causes are always framed as possibilities, never confirmed diagnoses.
 * No invented probabilities, confidence scores, prices, or component-life estimates.
 */

export type ProblemCategoryId =
  | 'starting'
  | 'engine-performance'
  | 'braking'
  | 'suspension'
  | 'servicing'
  | 'overheating'
  | 'warning-lights'
  | 'other';

export type VehicleZone = 'engine' | 'brakes' | 'suspension' | 'battery' | 'servicing' | 'general';

export type SafetySeverity = 'standard' | 'caution' | 'critical' | 'emergency';

export interface SymptomOption {
  id: string;
  label: string;
  possibleCauses: string[];
  /** Explicit safety override priority when selected */
  severity?: SafetySeverity;
  safetyTitle?: string;
  safetyGuidance?: string;
}

export interface ProblemCategory {
  id: ProblemCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  zone: VehicleZone;
  allowMultiple: boolean;
  defaultCauses: string[];
  defaultNextAction: string;
  defaultPrecaution: string;
  symptoms: SymptomOption[];
}

export const PROBLEM_CATEGORIES: ProblemCategory[] = [
  {
    id: 'starting',
    label: "My car won't start",
    shortLabel: 'Battery & Starting',
    description: 'Clicking, slow cranking, or no response when turning the key.',
    zone: 'battery',
    allowMultiple: true,
    defaultCauses: [
      'Weak, aged or discharged battery',
      'Loose, corroded or poor battery terminal connections',
      'Starter motor or solenoid fault',
      'Ignition switch or starting circuit fault',
      'Charging system issue preventing the battery from recharging',
    ],
    defaultNextAction:
      'Share what happens when you turn the key (clicking, slow crank, silence or dashboard lights) with Shaun on WhatsApp so an inspection can be discussed.',
    defaultPrecaution:
      'Avoid repeatedly cranking the starter motor for long periods, as this can drain the battery further or cause overheating in the starter circuit.',
    symptoms: [
      {
        id: 'start-nothing',
        label: 'Nothing happens when I turn the key',
        possibleCauses: [
          'Completely discharged or failed battery',
          'Poor or disconnected battery terminal connection',
          'Ignition switch, fuse, relay or starter circuit fault',
          'Gear selector / clutch safety switch not registering correctly',
        ],
      },
      {
        id: 'start-clicking',
        label: 'I hear a clicking sound',
        possibleCauses: [
          'Weak or discharged battery',
          'Poor battery connections',
          'Starter motor or solenoid fault',
        ],
      },
      {
        id: 'start-slow',
        label: 'The engine turns over slowly',
        possibleCauses: [
          'Weak or ageing battery',
          'High resistance or corrosion on battery terminals or earth strap',
          'Starter motor drawing excessive current or wearing out',
          'Thickened or degraded engine oil if severely overdue for a service',
        ],
      },
      {
        id: 'start-cranks-no-start',
        label: 'The engine turns over but does not start',
        possibleCauses: [
          'Fuel delivery issue (such as low fuel, pump or filter issue)',
          'Ignition system problem (such as spark plugs, coils or wiring)',
          'Engine sensor fault affecting fuel or ignition timing',
          'Air intake or immobiliser issue',
        ],
      },
      {
        id: 'start-intermittent',
        label: 'The problem comes and goes',
        possibleCauses: [
          'Intermittent battery terminal or earth cable connection',
          'Early-stage starter motor or relay wear',
          'Battery nearing the end of its usable service life',
          'Intermittent sensor or ignition switch contact issue',
        ],
      },
    ],
  },
  {
    id: 'engine-performance',
    label: 'My engine is running rough',
    shortLabel: 'Engine',
    description: 'Rough idling, hesitation, loss of power, noise or vibration.',
    zone: 'engine',
    allowMultiple: true,
    defaultCauses: [
      'Ignition system problems (such as worn spark plugs or coil faults)',
      'Fuel delivery issues',
      'Air intake leaks or sensor problems',
      'Overdue routine engine servicing or restricted filters',
    ],
    defaultNextAction:
      'Note whether the issue happens when cold, warm, idling or accelerating, and send those details to Shaun to arrange a physical inspection.',
    defaultPrecaution:
      'If a dashboard warning light starts flashing, power drops suddenly, or you notice smoke or burning smells, stop safely as soon as possible and avoid driving further.',
    symptoms: [
      {
        id: 'eng-rough-idle',
        label: 'Rough idling',
        possibleCauses: [
          'Ignition system problems',
          'Fuel delivery issues',
          'Air intake or sensor problems',
          'Engine mount wear contributing to felt vibration at idle',
        ],
      },
      {
        id: 'eng-power-loss',
        label: 'Loss of power',
        possibleCauses: [
          'Air intake, turbo or boost-system restriction or leak',
          'Fuel delivery or injector issue',
          'Ignition misfire',
          'Sensor fault or exhaust restriction',
        ],
        severity: 'caution',
        safetyTitle: 'Take care when accelerating or merging',
        safetyGuidance:
          'A noticeable loss of power can affect your ability to merge or overtake safely. Avoid hard acceleration and have the vehicle inspected before extended driving.',
      },
      {
        id: 'eng-hesitation',
        label: 'Hesitation when accelerating',
        possibleCauses: [
          'Ignition system wear (spark plugs or ignition coils)',
          'Fuel delivery or filter restriction',
          'Throttle body, air intake or sensor fault',
        ],
      },
      {
        id: 'eng-unusual-noise',
        label: 'Unusual engine noise',
        possibleCauses: [
          'Accessory belt, tensioner or pulley wear',
          'Exhaust leak or loose heat shield',
          'Internal mechanical wear requiring prompt inspection',
          'Low engine oil level affecting lubrication',
        ],
        severity: 'caution',
        safetyTitle: 'Unusual mechanical noises need careful attention',
        safetyGuidance:
          'Avoid revving the engine to test the noise. If the noise is loud, metallic, or accompanied by a warning light, stop safely and switch off the engine.',
      },
      {
        id: 'eng-vibration',
        label: 'Excessive vibration',
        possibleCauses: [
          'Engine misfire related to ignition or fuel delivery',
          'Worn engine or gearbox mounts',
          'Air intake or sensor imbalance',
        ],
      },
    ],
  },
  {
    id: 'braking',
    label: 'My brakes are making a noise',
    shortLabel: 'Brakes',
    description: 'Squealing, grinding, pedal changes, pulling or vibration.',
    zone: 'brakes',
    allowMultiple: true,
    defaultCauses: [
      'Brake pad wear',
      'Brake surface contamination or glaze',
      'Worn or uneven brake discs',
      'Other brake component issues requiring inspection',
    ],
    defaultNextAction:
      'Braking systems are safety-critical. Share the exact symptoms with Shaun on WhatsApp so the braking system can be inspected promptly.',
    defaultPrecaution:
      'If braking feels weaker, spongy, or pulls sharply to one side, do not assume the vehicle is safe to drive normally.',
    symptoms: [
      {
        id: 'brk-squealing',
        label: 'Squealing',
        possibleCauses: [
          'Brake pad wear',
          'Brake surface contamination',
          'Other brake component issues',
        ],
      },
      {
        id: 'brk-grinding',
        label: 'Grinding',
        possibleCauses: [
          'Severely worn brake pads allowing metal-to-metal contact',
          'Scored or damaged brake discs',
          'Foreign debris trapped between the pad and brake disc',
        ],
        severity: 'critical',
        safetyTitle: 'Severe brake grinding requires urgent attention',
        safetyGuidance:
          'Grinding noises during braking can indicate severely worn brake components and reduced stopping effectiveness. Stop in a safe place when possible, avoid continuing to drive normally, and arrange professional inspection or assistance.',
      },
      {
        id: 'brk-vibration',
        label: 'Steering vibration when braking',
        possibleCauses: [
          'Uneven brake disc thickness or surface variation',
          'Brake pad material transfer on the disc face',
          'Worn suspension or wheel-hub components felt under braking load',
        ],
        severity: 'caution',
        safetyTitle: 'Allow extra following distance',
        safetyGuidance:
          'Steering vibration during braking warrants prompt inspection of the discs and suspension components. Drive cautiously if moving the vehicle to a safe stop.',
      },
      {
        id: 'brk-soft-pedal',
        label: 'Soft or sinking brake pedal',
        possibleCauses: [
          'Air or moisture inside the hydraulic brake lines',
          'Brake fluid leak in a line, hose, caliper or wheel cylinder',
          'Internal brake master cylinder fault',
        ],
        severity: 'critical',
        safetyTitle: 'Do not continue driving with a soft or sinking pedal',
        safetyGuidance:
          'A soft, spongy or sinking brake pedal can mean serious loss of hydraulic braking pressure. Stop the vehicle safely as soon as possible, switch off the engine, and arrange professional assistance.',
      },
      {
        id: 'brk-pulling',
        label: 'Vehicle pulling while braking',
        possibleCauses: [
          'Uneven brake caliper operation or sticking slide pins',
          'Contaminated brake pads on one side',
          'Uneven brake wear, tyre pressure or suspension wear',
        ],
        severity: 'caution',
        safetyTitle: 'Braking stability may be reduced',
        safetyGuidance:
          'A vehicle pulling to one side under braking can make stopping unpredictable. Keep speed low, avoid sudden braking, and arrange a physical brake inspection promptly.',
      },
      {
        id: 'brk-reduced',
        label: 'Reduced braking ability',
        possibleCauses: [
          'Hydraulic brake pressure loss or fluid leak',
          'Severely worn or contaminated brake pads and discs',
          'Brake booster or vacuum-system issue',
        ],
        severity: 'critical',
        safetyTitle: 'Reduced braking ability is a serious safety risk',
        safetyGuidance:
          'Stop the vehicle safely using gentle, controlled pressure and move clear of traffic if possible. Switch off the engine and arrange professional assistance before attempting to drive further.',
      },
    ],
  },
  {
    id: 'suspension',
    label: 'I hear knocking over bumps',
    shortLabel: 'Suspension',
    description: 'Knocks, bouncing, uneven tyre wear, leaning or instability.',
    zone: 'suspension',
    allowMultiple: true,
    defaultCauses: [
      'Worn suspension bushes',
      'Stabiliser (sway bar) links',
      'Suspension mounts',
      'Other worn suspension components',
    ],
    defaultNextAction:
      'Let Shaun know whether the noise comes from the front, rear, left or right, and share your vehicle details for an inspection enquiry.',
    defaultPrecaution:
      'Worn suspension parts affect steering control, braking distances and tyre wear. Drive conservatively on uneven roads until checked.',
    symptoms: [
      {
        id: 'sus-knocking',
        label: 'Knocking over bumps',
        possibleCauses: [
          'Worn suspension bushes',
          'Stabiliser links',
          'Suspension mounts',
          'Other worn suspension components',
        ],
      },
      {
        id: 'sus-bouncing',
        label: 'Excessive bouncing',
        possibleCauses: [
          'Worn shock absorbers or suspension struts',
          'Aged suspension dampers failing to control spring movement',
        ],
        severity: 'caution',
        safetyTitle: 'Tyre grip and stopping distance may be affected',
        safetyGuidance:
          'Excessive bouncing reduces how consistently the tyres stay in contact with the road surface. Slow down over bumps and corners until inspected.',
      },
      {
        id: 'sus-tyre-wear',
        label: 'Uneven tyre wear',
        possibleCauses: [
          'Worn suspension bushes, ball joints or tie-rod ends',
          'Wheel alignment drift caused by component wear or impact',
          'Worn shock absorbers causing irregular tyre contact',
        ],
      },
      {
        id: 'sus-unstable',
        label: 'Vehicle feels unstable',
        possibleCauses: [
          'Significantly worn steering or suspension joints',
          'Failed shock absorber or strut assembly',
          'Broken coil spring or severely worn control-arm bush',
        ],
        severity: 'critical',
        safetyTitle: 'Severe vehicle instability requires immediate stopping',
        safetyGuidance:
          'If your vehicle sways sharply, wanders unpredictably or feels unsafe to steer, reduce speed gradually, stop in a safe location, switch off the engine, and arrange professional assistance.',
      },
      {
        id: 'sus-low-side',
        label: 'Vehicle sits lower on one side',
        possibleCauses: [
          'Broken, fatigued or sagging coil spring',
          'Damaged suspension strut or spring seat',
          'Air-suspension leak (where fitted)',
        ],
        severity: 'critical',
        safetyTitle: 'Do not drive with a suspected collapsed spring or strut',
        safetyGuidance:
          'A sagging corner can affect steering clearance, tyre contact and braking balance. Stop safely and arrange a physical inspection before continuing to drive.',
      },
    ],
  },
  {
    id: 'servicing',
    label: 'My car is overdue for a service',
    shortLabel: 'Engine Servicing',
    description: 'Interval reached, exceeded, unknown history or trip planning.',
    zone: 'servicing',
    allowMultiple: true,
    defaultCauses: [
      'Routine oil and filter replacement due based on time or mileage',
      'Air, cabin or fuel filter inspection depending on manufacturer schedule',
      'Spark plug or belt inspection due according to model-specific intervals',
      'General wear-and-tear checks across fluids, brakes and suspension',
    ],
    defaultNextAction:
      'Send your vehicle make, model, year and approximate mileage in kilometres to Shaun on WhatsApp to enquire about routine engine servicing.',
    defaultPrecaution:
      'Service intervals vary by manufacturer, model and operating conditions. Consult your service book where available.',
    symptoms: [
      {
        id: 'srv-reached',
        label: 'Service interval reached',
        possibleCauses: [
          'Scheduled engine oil and filter replacement due',
          'Manufacturer-recommended inspection items now due for the current mileage or age',
        ],
      },
      {
        id: 'srv-exceeded',
        label: 'Service interval exceeded',
        possibleCauses: [
          'Degraded engine oil offering reduced protection',
          'Restricted air or fuel filters affecting efficiency',
          'Overdue visual inspection of brakes, belts, hoses and fluids',
        ],
        severity: 'caution',
        safetyTitle: 'Avoid delaying overdue servicing',
        safetyGuidance:
          'Running overdue on engine oil and filters can increase wear on engine components. Arrange routine servicing as soon as convenient.',
      },
      {
        id: 'srv-unsure',
        label: 'Unsure when the last service was completed',
        possibleCauses: [
          'Missing service history requiring baseline inspection',
          'Oil, filters and wear items may need evaluation before setting a fresh interval',
        ],
      },
      {
        id: 'srv-long-trip',
        label: 'Planning a long journey',
        possibleCauses: [
          'Preventative servicing and visual checks help identify wear before extended highway driving',
          'Fluid levels, cooling system hoses, brakes and suspension benefit from inspection ahead of a trip',
        ],
      },
    ],
  },
  {
    id: 'overheating',
    label: 'My car is overheating',
    shortLabel: 'Cooling System',
    description: 'High temperature gauge, steam, warning light or coolant leak.',
    zone: 'engine',
    allowMultiple: true,
    defaultCauses: [
      'Low coolant level or coolant leak',
      'Cooling fan, thermostat or water pump issue',
      'Restricted radiator or ageing radiator hose',
      'Other cooling system fault requiring inspection',
    ],
    defaultNextAction:
      'Once the vehicle is safely stopped and completely off, share the symptoms with Shaun on WhatsApp to arrange inspection guidance.',
    defaultPrecaution:
      'Never open a hot radiator cap or coolant expansion tank cap. Pressurised boiling coolant and steam can cause severe burns.',
    symptoms: [
      {
        id: 'ovh-high-gauge',
        label: 'Temperature gauge is unusually high',
        possibleCauses: [
          'Low coolant level or cooling system leak',
          'Thermostat stuck closed or cooling fan not operating',
          'Water pump or radiator flow issue',
        ],
        severity: 'critical',
        safetyTitle: 'Overheating can rapidly damage your engine',
        safetyGuidance:
          'Pull over safely as soon as possible, switch off the engine, and keep clear of the engine bay. Never open a hot cooling system cap. Arrange professional assistance once stopped safely.',
      },
      {
        id: 'ovh-steam',
        label: 'Steam is visible',
        possibleCauses: [
          'Boiling coolant escaping from a split hose, radiator or cap',
          'Severe engine overheating event',
        ],
        severity: 'critical',
        safetyTitle: 'Stop immediately — hot steam can cause severe burns',
        safetyGuidance:
          'Safely pull off the road, switch off the engine, exit the vehicle carefully if needed, and stay well clear of the bonnet. Never open a hot cooling system cap. Arrange professional assistance.',
      },
      {
        id: 'ovh-warning',
        label: 'Coolant warning light',
        possibleCauses: [
          'Low coolant level in the expansion tank',
          'Elevated engine coolant temperature',
          'Coolant level or temperature sensor fault',
        ],
        severity: 'critical',
        safetyTitle: 'Treat coolant warning lights seriously',
        safetyGuidance:
          'Stop safely as soon as conditions allow and switch off the engine. Do not open a hot coolant cap to inspect levels. Arrange professional inspection or assistance.',
      },
      {
        id: 'ovh-leak',
        label: 'Coolant leak suspected',
        possibleCauses: [
          'Perished coolant hose or loose hose clamp',
          'Leaking radiator, thermostat housing or water pump seal',
          'Cracked coolant expansion tank',
        ],
        severity: 'caution',
        safetyTitle: 'Avoid driving with a suspected coolant leak',
        safetyGuidance:
          'Losing coolant can quickly lead to overheating. Do not open a hot cooling system. If the temperature gauge rises or steam appears, stop safely and switch off the engine.',
      },
    ],
  },
  {
    id: 'warning-lights',
    label: 'A dashboard warning light is on',
    shortLabel: 'Warning Lights',
    description: 'Check engine, oil pressure, battery, brake, ABS or temperature.',
    zone: 'general',
    allowMultiple: true,
    defaultCauses: [
      'Sensor, electrical or mechanical fault detected by the vehicle management system',
      'Fluid level or pressure warning requiring prompt attention',
      'Charging, braking or engine emissions-related fault',
    ],
    defaultNextAction:
      'Safely note the symbol shape and colour (red or amber) while parked, and send a description or photo to Shaun on WhatsApp.',
    defaultPrecaution:
      'Red warning lights generally indicate urgent issues requiring immediate stopping, whereas amber lights typically indicate attention is needed soon.',
    symptoms: [
      {
        id: 'wl-engine-solid',
        label: 'Engine warning light',
        possibleCauses: [
          'Sensor or emissions-system fault',
          'Ignition, fuel delivery or air intake issue',
          'Loose fuel cap on some vehicles',
        ],
        severity: 'caution',
        safetyTitle: 'Amber engine light should be checked promptly',
        safetyGuidance:
          'A steady engine light indicates a fault has been recorded. Avoid hard driving and arrange an inspection. If it begins flashing or the engine runs roughly, stop safely.',
      },
      {
        id: 'wl-engine-flashing',
        label: 'Flashing engine warning light',
        possibleCauses: [
          'Active engine misfire capable of causing rapid exhaust or catalyst damage',
          'Severe ignition or fuel delivery fault',
        ],
        severity: 'critical',
        safetyTitle: 'Flashing engine light — stop safely',
        safetyGuidance:
          'A flashing engine warning light commonly signals a serious misfire. Ease off the throttle, pull over safely as soon as possible, switch off the engine, and arrange professional assistance.',
      },
      {
        id: 'wl-oil',
        label: 'Oil pressure warning',
        possibleCauses: [
          'Critically low engine oil level',
          'Oil pump, oil filter or internal lubrication pressure fault',
          'Oil pressure sensor fault (cannot be assumed without inspection)',
        ],
        severity: 'critical',
        safetyTitle: 'Oil pressure warning — switch off the engine safely',
        safetyGuidance:
          'Low oil pressure can cause severe engine damage within moments. Stop in a safe place immediately, switch off the engine, and do not restart it until inspected professionally.',
      },
      {
        id: 'wl-battery',
        label: 'Battery warning',
        possibleCauses: [
          'Alternator or charging system not charging the battery',
          'Broken, loose or slipping drive belt',
          'Battery connection or electrical charging fault',
        ],
        severity: 'caution',
        safetyTitle: 'Vehicle may lose electrical power while driving',
        safetyGuidance:
          'A battery warning light usually means the charging system is not supplying power. Switch off non-essential electronics and arrange an inspection promptly — the engine may stall if the battery drains completely.',
      },
      {
        id: 'wl-brake',
        label: 'Brake warning',
        possibleCauses: [
          'Handbrake partially engaged',
          'Low brake fluid level (which may indicate a leak or worn pads)',
          'Hydraulic braking system fault',
        ],
        severity: 'critical',
        safetyTitle: 'Verify handbrake is fully released — otherwise stop safely',
        safetyGuidance:
          'If the red brake warning light remains on after the handbrake is fully released, do not assume the brakes are safe. Stop safely and arrange professional inspection or assistance.',
      },
      {
        id: 'wl-temp',
        label: 'Temperature warning',
        possibleCauses: [
          'Engine coolant temperature exceeding safe range',
          'Low coolant level, leak or cooling fan/thermostat fault',
        ],
        severity: 'critical',
        safetyTitle: 'Overheating warning — stop safely and switch off',
        safetyGuidance:
          'Pull over safely as soon as possible and switch off the engine. Never open a hot cooling system cap. Arrange professional assistance.',
      },
      {
        id: 'wl-abs',
        label: 'ABS warning',
        possibleCauses: [
          'ABS wheel speed sensor or wiring fault',
          'ABS module or hydraulic unit issue',
        ],
        severity: 'caution',
        safetyTitle: 'Anti-lock braking assistance may be unavailable',
        safetyGuidance:
          'Normal braking may still work, but wheels could lock more easily during emergency stops. Increase following distance and arrange a brake system inspection.',
      },
      {
        id: 'wl-unknown',
        label: 'Unknown warning light',
        possibleCauses: [
          'Vehicle-specific advisory or fault warning',
          'Requires visual identification from your owner manual or a photo',
        ],
        severity: 'caution',
        safetyTitle: 'Check warning light colour and manual when parked',
        safetyGuidance:
          'Red symbols generally require stopping safely straight away. Once safely parked, you can check your owner manual or send a clear photo to Shaun on WhatsApp.',
      },
    ],
  },
  {
    id: 'other',
    label: 'Something else',
    shortLabel: 'General Enquiry',
    description: 'Another noise, vibration, fluid mark, smell or concern.',
    zone: 'general',
    allowMultiple: false,
    defaultCauses: [
      'Symptoms outside the common categories require a clear description and physical inspection',
      'Multiple vehicle systems can produce similar noises, vibrations or smells',
    ],
    defaultNextAction:
      'Use the optional description box below to tell Shaun what you noticed, when it happens, and any relevant vehicle details.',
    defaultPrecaution:
      'If you ever notice smoke, a strong burning smell, loss of steering or braking control, or any safety hazard, stop safely away from traffic and arrange appropriate assistance.',
    symptoms: [
      {
        id: 'oth-general',
        label: 'Describe the issue in the notes field below',
        possibleCauses: [
          'Requires direct discussion with Shaun and a physical inspection to explore causes accurately',
        ],
      },
    ],
  },
];

export interface VehicleDetailsInput {
  make: string;
  model: string;
  year: string;
  mileage: string;
}

export interface AssistantEvaluation {
  severity: SafetySeverity;
  headline: string;
  safetyBannerTitle: string | null;
  safetyBannerGuidance: string | null;
  selectedSymptomLabels: string[];
  possibleCauses: string[];
  recommendedNextAction: string;
  precautionaryGuidance: string;
}

const SEVERITY_RANK: Record<SafetySeverity, number> = {
  standard: 0,
  caution: 1,
  critical: 2,
  emergency: 3,
};

/**
 * Deterministic safety-priority rules engine.
 * Serious symptoms ALWAYS override lower-priority results.
 */
export function evaluateSymptoms(
  categoryId: ProblemCategoryId,
  selectedSymptomIds: string[],
  smokeOrFireSuspected: boolean,
): AssistantEvaluation {
  const category =
    PROBLEM_CATEGORIES.find((c) => c.id === categoryId) ?? PROBLEM_CATEGORIES[0];

  const selectedSymptoms = category.symptoms.filter((s) =>
    selectedSymptomIds.includes(s.id),
  );

  // Deduplicate possible causes while preserving deterministic order
  const causesSet = new Set<string>();
  if (selectedSymptoms.length > 0) {
    selectedSymptoms.forEach((s) => {
      s.possibleCauses.forEach((c) => causesSet.add(c));
    });
  } else {
    category.defaultCauses.forEach((c) => causesSet.add(c));
  }

  let highestSeverity: SafetySeverity = 'standard';
  let safetyBannerTitle: string | null = null;
  let safetyBannerGuidance: string | null = null;

  for (const s of selectedSymptoms) {
    const sev = s.severity ?? 'standard';
    if (SEVERITY_RANK[sev] > SEVERITY_RANK[highestSeverity]) {
      highestSeverity = sev;
      safetyBannerTitle = s.safetyTitle ?? null;
      safetyBannerGuidance = s.safetyGuidance ?? null;
    }
  }

  // Emergency override: smoke or suspected fire supersedes EVERYTHING else
  if (smokeOrFireSuspected) {
    return {
      severity: 'emergency',
      headline: 'Prioritise your safety immediately',
      safetyBannerTitle: 'Smoke or suspected fire detected',
      safetyBannerGuidance:
        'Pull over safely immediately if it is safe to do so, switch off the engine, move yourself and passengers well away from the vehicle, and contact local emergency services right away. Do not open the bonnet if you suspect a fire, as fresh air can make flames flare up. Note: Shonelanga Auto Repair does not provide towing or emergency roadside recovery.',
      selectedSymptomLabels: [
        ...selectedSymptoms.map((s) => s.label),
        'Smoke or suspected fire',
      ],
      possibleCauses: Array.from(causesSet),
      recommendedNextAction:
        'Ensure everyone is safe and emergency services have been contacted first. Only once the situation is safe should you arrange mechanical inspection or transport with an appropriate provider.',
      precautionaryGuidance:
        'Do not attempt to inspect or drive the vehicle. Never open a hot cooling system or a bonnet with suspected fire underneath.',
    };
  }

  if (highestSeverity === 'critical') {
    return {
      severity: 'critical',
      headline: 'High-priority safety warning',
      safetyBannerTitle: safetyBannerTitle ?? 'Stop safely and arrange professional assistance',
      safetyBannerGuidance:
        safetyBannerGuidance ??
        'Based on the symptoms selected, continuing to drive may be unsafe or risk serious vehicle damage. Stop in a safe place, switch off the engine, and arrange professional assistance.',
      selectedSymptomLabels: selectedSymptoms.map((s) => s.label),
      possibleCauses: Array.from(causesSet),
      recommendedNextAction:
        'Do not assume the vehicle is safe to drive. Once stopped safely, you can share these details with Shaun on WhatsApp to discuss next steps and inspection arrangements. Note: Shonelanga Auto Repair does not provide towing or emergency recovery.',
      precautionaryGuidance:
        categoryId === 'overheating' || selectedSymptomIds.includes('wl-temp')
          ? 'Never open a hot radiator cap or coolant expansion tank cap. Do not attempt dangerous roadside tests.'
          : 'Avoid dangerous roadside tests or continuing to drive normally. A physical inspection is required before making decisions about repairs.',
    };
  }

  if (highestSeverity === 'caution') {
    return {
      severity: 'caution',
      headline: 'Possible causes to inspect soon',
      safetyBannerTitle: safetyBannerTitle ?? 'Drive cautiously until inspected',
      safetyBannerGuidance:
        safetyBannerGuidance ??
        'Your selected symptoms warrant a prompt physical inspection. If conditions worsen, warning lights flash, or control feels reduced, stop safely and switch off the engine.',
      selectedSymptomLabels: selectedSymptoms.map((s) => s.label),
      possibleCauses: Array.from(causesSet),
      recommendedNextAction: category.defaultNextAction,
      precautionaryGuidance: category.defaultPrecaution,
    };
  }

  return {
    severity: 'standard',
    headline: 'Possible causes to explore',
    safetyBannerTitle: null,
    safetyBannerGuidance: null,
    selectedSymptomLabels:
      selectedSymptoms.length > 0
        ? selectedSymptoms.map((s) => s.label)
        : [category.label],
    possibleCauses: Array.from(causesSet),
    recommendedNextAction: category.defaultNextAction,
    precautionaryGuidance: category.defaultPrecaution,
  };
}

/**
 * Builds a clean, structured WhatsApp message containing ONLY information
 * explicitly provided by the visitor.
 */
export function buildAssistantWhatsAppMessage(params: {
  categoryId: ProblemCategoryId;
  selectedSymptomLabels: string[];
  smokeOrFireSuspected: boolean;
  additionalInfo: string;
  vehicle: VehicleDetailsInput;
}): string {
  const category =
    PROBLEM_CATEGORIES.find((c) => c.id === params.categoryId) ??
    PROBLEM_CATEGORIES[0];

  const lines: string[] = [
    'Hi Shaun, I used the vehicle assistant on your website.',
    '',
  ];

  const vehicleName = [params.vehicle.make.trim(), params.vehicle.model.trim()]
    .filter(Boolean)
    .join(' ');
  if (vehicleName) {
    lines.push(`Vehicle: ${vehicleName}`);
  }
  if (params.vehicle.year.trim()) {
    lines.push(`Year: ${params.vehicle.year.trim()}`);
  }
  if (params.vehicle.mileage.trim()) {
    const raw = params.vehicle.mileage.trim().replace(/[^\d]/g, '');
    const formatted = raw ? Number(raw).toLocaleString('en-ZA') : params.vehicle.mileage.trim();
    lines.push(`Mileage: ${formatted} km`);
  }

  lines.push(`Problem: ${category.label}`);

  if (params.selectedSymptomLabels.length > 0) {
    lines.push('');
    lines.push('Symptoms:');
    params.selectedSymptomLabels.forEach((label) => {
      lines.push(`- ${label}`);
    });
  } else if (params.smokeOrFireSuspected) {
    lines.push('');
    lines.push('Symptoms:');
    lines.push('- Smoke or suspected fire');
  }

  if (params.additionalInfo.trim()) {
    lines.push('');
    lines.push('Additional information:');
    lines.push(params.additionalInfo.trim());
  }

  lines.push('');
  lines.push('Could you please assist with an inspection?');

  return lines.join('\n');
}
