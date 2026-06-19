export const WIDGET_ADD_STEPS = [
  "Long press on your home screen",
  "Tap 'Widgets' or 'Add widget'",
  "Find and select 'ZenWalls Elite'",
  "Drag your chosen widget to the home screen",
];

export const FIRST_TIME_KEY = "@zenwalls:firstTimeSeen";

export async function getWidgetAddGuide(): Promise<string[]> {
  return WIDGET_ADD_STEPS;
}
