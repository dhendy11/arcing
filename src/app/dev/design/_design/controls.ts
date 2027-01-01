// The 65 lines of docs/design/basic-controls.md, split into in use and not used.

export const CONTROLS = [
  [1, "Button", "have several"],
  [2, "Icon-only button", "have one"],
  [4, "Text link", "have one"],
  [8, "Single-line text field", "have several"],
  [9, "Multi-line text field", "have one"],
  [14, "Password field", "have one"],
  [16, "Field label, help and error text", "have several"],
  [20, "Segmented control", "have one"],
  [21, "Dropdown select", "have one"],
  [37, "Tabs", "have several"],
  [38, "Top bar", "have one"],
  [39, "Back link", "have one"],
  [44, "Status chip", "have several"],
  [45, "Tag", "have one"],
  [48, "Card", "have several"],
  [49, "List row", "have one"],
  [55, "Divider and section header", "have several"],
] as const;

export type ControlNumber = (typeof CONTROLS)[number][0];

export const UNUSED: [number, string][] = [
  [3, "Button group and split button"], [5, "Floating add button"], [6, "Copy button"], [7, "Row actions menu"],
  [10, "Rich text editor"], [11, "Search box"], [12, "Number field"], [13, "Money field"], [15, "Click-to-edit text"],
  [17, "Check box"], [18, "Radio buttons"], [19, "Switch"], [22, "Searchable picker"], [23, "Tag entry"],
  [24, "Color picker"], [25, "Slider"], [26, "Rating"], [27, "Date picker"], [28, "Time picker"], [29, "Date range"],
  [30, "Duration"], [31, "Repeat rule"], [32, "Quick picks"], [33, "File upload"], [34, "Photo capture"],
  [35, "Barcode or QR scan"], [36, "Signature"], [40, "Pagination or load more"], [41, "Steps in a multi-step form"],
  [42, "Command menu"], [43, "Filter, sort and saved views"], [46, "Count badge and unread dot"],
  [47, "Avatar or initials"], [50, "Table"], [51, "Expand and collapse section"], [52, "Label and value pair"],
  [53, "Stat tile"], [54, "Progress bar or ring"], [56, "Keyboard shortcut hint"], [57, "Image or thumbnail"],
  [58, "Tooltip"], [59, "Popover"], [60, "Dropdown and right-click menu"], [61, "Drag handle and drop marker"],
  [62, "Swipe action"], [63, "Resizable divider"], [64, "Pull to refresh"], [65, "Bulk selection bar"],
];
