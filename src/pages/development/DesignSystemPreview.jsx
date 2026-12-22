import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  Clock,
  Copy,
  Mail,
  Plus,
  Search,
  Trash2,
  Wrench,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Dropdown,
  Input,
  Modal,
  Pagination,
  SectionHeading,
  Select,
  Tabs,
  Textarea,
  Tooltip,
} from "../../components/ui";

const BRAND_COLORS = [
  {
    name: "Primary",
    token: "--color-primary",
    hex: "#171C24",
    usage: "Main brand color & dark surfaces",
  },
  {
    name: "Primary Light",
    token: "--color-primary-light",
    hex: "#293241",
    usage: "Secondary dark surfaces & hovers",
  },
  {
    name: "Accent",
    token: "--color-accent",
    hex: "#F97316",
    usage: "Primary actions & highlights",
  },
  {
    name: "Accent Hover",
    token: "--color-accent-hover",
    hex: "#EA580C",
    usage: "Hover states for accent actions",
  },
];

const NEUTRAL_COLORS = [
  {
    name: "Background",
    token: "--color-background",
    hex: "#F8FAFC",
    usage: "Application canvas",
    border: true,
  },
  {
    name: "Surface",
    token: "--color-surface",
    hex: "#FFFFFF",
    usage: "Cards, inputs & panels",
    border: true,
  },
  {
    name: "Text Primary",
    token: "--color-text-primary",
    hex: "#1E293B",
    usage: "Headings & body copy",
  },
  {
    name: "Text Secondary",
    token: "--color-text-secondary",
    hex: "#64748B",
    usage: "Supporting text & metadata",
  },
  {
    name: "Border",
    token: "--color-border",
    hex: "#E2E8F0",
    usage: "Dividers & card outlines",
    border: true,
  },
];

const SEMANTIC_COLORS = [
  {
    name: "Success",
    token: "--color-success",
    hex: "#16A34A",
    usage: "Completed & approved states",
  },
  {
    name: "Warning",
    token: "--color-warning",
    hex: "#D97706",
    usage: "Pending & attention states",
  },
  {
    name: "Danger",
    token: "--color-danger",
    hex: "#DC2626",
    usage: "Errors & destructive actions",
  },
  {
    name: "Info",
    token: "--color-info",
    hex: "#0284C7",
    usage: "In-progress & informational states",
  },
];

const TYPOGRAPHY_SCALE = [
  {
    label: "Display",
    className: "motrix-display",
    spec: "clamp(32px–48px) · 700 · LH 1.15",
    sample: "Precision Care for Every Mile",
  },
  {
    label: "Page Title",
    className: "motrix-page-title",
    spec: "clamp(24px–32px) · 700 · LH 1.15",
    sample: "Service Appointments Overview",
  },
  {
    label: "Section Heading",
    className: "motrix-section-title",
    spec: "clamp(20px–24px) · 600 · LH 1.3",
    sample: "Scheduled Maintenance Bays",
  },
  {
    label: "Card Heading",
    className: "motrix-card-title",
    spec: "17px · 600 · LH 1.3",
    sample: "2022 Toyota Camry · Brake Inspection",
  },
  {
    label: "Body",
    className: "motrix-body",
    spec: "15px · 400 · LH 1.55",
    sample:
      "All inspections follow the MOTRIX eight-stage workflow, keeping customers informed from vehicle check-in through final quality verification.",
  },
  {
    label: "Supporting",
    className: "motrix-supporting",
    spec: "14px · 400 · LH 1.55",
    sample:
      "Estimated turnaround includes initial diagnostics, OEM parts confirmation, and road test validation.",
  },
  {
    label: "Label",
    className: "motrix-label",
    spec: "13px · 500 · LH 1.3",
    sample: "License Plate Number",
  },
  {
    label: "Metadata",
    className: "motrix-meta",
    spec: "12px · 500 · LH 1.3",
    sample: "Updated 12 minutes ago · Bay 03 · Job #MTX-1048",
  },
];

const SPACING_TOKENS = [
  { token: "--space-1", value: "4px", width: "4px" },
  { token: "--space-2", value: "8px", width: "8px" },
  { token: "--space-3", value: "12px", width: "12px" },
  { token: "--space-4", value: "16px", width: "16px" },
  { token: "--space-5", value: "20px", width: "20px" },
  { token: "--space-6", value: "24px", width: "24px" },
  { token: "--space-8", value: "32px", width: "32px" },
  { token: "--space-10", value: "40px", width: "40px" },
  { token: "--space-12", value: "48px", width: "48px" },
  { token: "--space-16", value: "64px", width: "64px" },
];

const RADIUS_TOKENS = [
  {
    name: "Small",
    token: "--radius-sm",
    value: "6px",
    usage: "Badges & chips",
    className: "rounded-sm",
  },
  {
    name: "Medium",
    token: "--radius-md",
    value: "8px",
    usage: "Buttons & inputs",
    className: "rounded-md",
  },
  {
    name: "Large",
    token: "--radius-lg",
    value: "12px",
    usage: "Cards & containers",
    className: "rounded-lg",
  },
  {
    name: "Extra Large",
    token: "--radius-xl",
    value: "16px",
    usage: "Modals & panels",
    className: "rounded-xl",
  },
];

const SHADOW_TOKENS = [
  {
    name: "XS",
    token: "--shadow-xs",
    usage: "Buttons & subtle controls",
    className: "shadow-xs",
  },
  {
    name: "Card",
    token: "--shadow-card",
    usage: "Default surface cards",
    className: "shadow-card",
  },
  {
    name: "Dropdown",
    token: "--shadow-dropdown",
    usage: "Menus & hovered cards",
    className: "shadow-dropdown",
  },
  {
    name: "Elevated",
    token: "--shadow-elevated",
    usage: "Dialogs & overlays",
    className: "shadow-elevated",
  },
];

const NAV_LINKS = [
  { href: "#colors", label: "Colors" },
  { href: "#typography", label: "Typography" },
  { href: "#buttons", label: "Buttons" },
  { href: "#inputs", label: "Inputs" },
  { href: "#badges", label: "Badges" },
  { href: "#cards", label: "Cards" },
  { href: "#more-components", label: "More Components" },
  { href: "#foundations", label: "Tokens" },
];

function ColorSwatch({ item, copiedHex, onCopy }) {
  const isCopied = copiedHex === item.hex;

  return (
    <button
      type="button"
      onClick={() => onCopy(item.hex)}
      className="group flex w-full flex-col overflow-hidden rounded-lg border border-border bg-surface text-left shadow-card transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-dropdown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      title={`Copy ${item.hex}`}
    >
      <div
        className={`h-20 w-full ${item.border ? "border-b border-border" : ""}`}
        style={{ backgroundColor: item.hex }}
      />
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
        <div className="space-y-1">
          <p className="text-sm font-semibold leading-snug text-primary">
            {item.name}
          </p>
          <div className="flex items-center justify-between gap-2 font-mono text-xs text-text-secondary">
            <span>{item.hex}</span>
            {isCopied ? (
              <span className="inline-flex items-center gap-1 text-success-text">
                <Check
                  className="h-3.5 w-3.5 text-success"
                  aria-hidden="true"
                />
                Copied
              </span>
            ) : (
              <Copy
                className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            )}
          </div>
          <p className="font-mono text-[11px] leading-snug text-text-muted break-all">
            {item.token}
          </p>
        </div>
        <p className="text-xs leading-snug text-text-secondary">{item.usage}</p>
      </div>
    </button>
  );
}

export default function DesignSystemPreview() {
  const [copiedHex, setCopiedHex] = useState("");
  const [simLoading, setSimLoading] = useState(false);

  // State for the extended component previews
  const [selectedVehicle, setSelectedVehicle] = useState("car");
  const [notes, setNotes] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still give visual feedback
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? "" : prev));
    }, 1500);
  };

  const triggerLoadingPreview = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 1800);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Top Reference Header */}
      <header className="sticky top-0 z-30 border-b border-primary-light bg-primary text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-primary">
                <Wrench
                  className="h-4.5 w-4.5"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </span>
              <span className="text-base font-bold tracking-[0.04em] text-white">
                MOTRIX
              </span>
            </Link>
            <span
              className="hidden h-4 w-px bg-white/20 sm:inline-block"
              aria-hidden="true"
            />
            <span className="hidden truncate text-xs font-medium text-white/75 sm:inline-block">
              Design System v1.0
            </span>
          </div>

          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Design system sections"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-primary-light px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      {/* Intro Band */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default" size="sm">
                  Version 1.0
                </Badge>
                <Badge variant="info" size="sm" dot>
                  Development Reference
                </Badge>
              </div>
              <h1 className="motrix-page-title">MOTRIX Design System</h1>
              <p className="motrix-body text-text-secondary">
                Foundational color tokens, Inter typography hierarchy, elevation
                rules, and reusable UI primitives shared across the public
                website and all role-based dashboards.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-6 border-t border-border pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xl font-bold text-primary">13</p>
                <p className="whitespace-nowrap text-xs text-text-secondary">
                  Color tokens
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-primary">15</p>
                <p className="whitespace-nowrap text-xs text-text-secondary">
                  UI components
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-primary">Inter</p>
                <p className="whitespace-nowrap text-xs text-text-secondary">
                  Primary font
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-12 lg:px-8">
        {/* 1. Colors */}
        <section id="colors" className="scroll-mt-24 space-y-8">
          <SectionHeading
            eyebrow="01 · Foundations"
            title="Color Palette"
            description="Click any swatch to copy its hex value. All tokens are exposed via CSS custom properties and Tailwind CSS v4 theme utilities."
          />

          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-text-secondary uppercase">
                Brand & Actions
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {BRAND_COLORS.map((item) => (
                  <ColorSwatch
                    key={item.token}
                    item={item}
                    copiedHex={copiedHex}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-text-secondary uppercase">
                Surfaces, Text & Borders
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {NEUTRAL_COLORS.map((item) => (
                  <ColorSwatch
                    key={item.token}
                    item={item}
                    copiedHex={copiedHex}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-text-secondary uppercase">
                Semantic Status
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SEMANTIC_COLORS.map((item) => (
                  <ColorSwatch
                    key={item.token}
                    item={item}
                    copiedHex={copiedHex}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Typography */}
        <section id="typography" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="02 · Foundations"
            title="Typography Hierarchy"
            description="Built on Inter (400, 500, 600, 700) with fluid heading sizes that remain legible across mobile, tablet, and desktop screens."
          />

          <Card padding="none">
            <div className="divide-y divide-border">
              {TYPOGRAPHY_SCALE.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-2 px-5 py-5 sm:px-6 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <div className="md:col-span-3">
                    <p className="text-xs font-semibold text-primary">
                      {row.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-text-secondary">
                      {row.spec}
                    </p>
                  </div>
                  <div className="min-w-0 md:col-span-9">
                    <p className={`${row.className} break-words`}>
                      {row.sample}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* 3. Buttons */}
        <section id="buttons" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="03 · Components"
            title="Buttons"
            description="Five semantic variants, three height scales, icon support, disabled state, and built-in loading feedback."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={triggerLoadingPreview}
                isLoading={simLoading}
              >
                {simLoading ? "Saving..." : "Test Loading State"}
              </Button>
            }
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card header={<h3 className="motrix-card-title">Variants</h3>}>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" isLoading={simLoading}>
                  Book Service
                </Button>
                <Button variant="secondary">View Schedule</Button>
                <Button variant="outline">Export Report</Button>
                <Button variant="ghost">Cancel</Button>
                <Button
                  variant="danger"
                  leftIcon={<Trash2 className="h-4 w-4" />}
                >
                  Remove
                </Button>
              </div>
            </Card>

            <Card header={<h3 className="motrix-card-title">Sizes & Icons</h3>}>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                >
                  Small
                </Button>
                <Button
                  size="md"
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Medium
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  leftIcon={<Calendar className="h-4 w-4" />}
                >
                  Large
                </Button>
              </div>
            </Card>

            <Card
              header={
                <h3 className="motrix-card-title">Disabled & Loading States</h3>
              }
              className="lg:col-span-2"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" disabled>
                  Primary Disabled
                </Button>
                <Button variant="secondary" disabled>
                  Secondary Disabled
                </Button>
                <Button variant="outline" disabled>
                  Outline Disabled
                </Button>
                <Button variant="primary" isLoading>
                  Submitting...
                </Button>
                <Button variant="outline" isLoading>
                  Loading Data
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* 4. Inputs */}
        <section id="inputs" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="04 · Components"
            title="Form Inputs"
            description="Accessible inputs with associated labels, optional icons, helper guidance, validation errors, and disabled states."
          />

          <Card>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input
                label="Customer Full Name"
                placeholder="e.g. Daniel Bekele"
                helperText="Enter the name shown on the service order."
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="name@example.com"
                leftIcon={<Mail className="h-4 w-4" />}
                helperText="Used for appointment confirmations."
              />
              <Input
                label="Search Vehicles or Jobs"
                type="search"
                placeholder="Search by plate, VIN, or job ID..."
                leftIcon={<Search className="h-4 w-4" />}
              />
              <Input
                label="License Plate"
                defaultValue="AA-2-B49"
                error="Enter a valid plate number format before saving."
                required
              />
              <Input
                label="Assigned Service Bay"
                defaultValue="Bay 03 — Engine & Diagnostics"
                disabled
                helperText="Read-only while repair is in progress."
              />
              <Input
                label="Preferred Appointment Date"
                type="date"
                defaultValue="2026-12-24"
              />
            </div>
          </Card>
        </section>

        {/* 5. Badges */}
        <section id="badges" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="05 · Components"
            title="Status Badges"
            description="High-contrast status labels tuned for the MOTRIX repair workflow and dashboard tables."
          />

          <Card>
            <div className="space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.06em] text-text-secondary uppercase">
                  Standard with Status Dot
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="default" dot>
                    Vehicle Received
                  </Badge>
                  <Badge variant="info" dot>
                    In Diagnosis
                  </Badge>
                  <Badge variant="warning" dot>
                    Awaiting Approval
                  </Badge>
                  <Badge variant="success" dot>
                    Ready for Collection
                  </Badge>
                  <Badge variant="danger" dot>
                    Action Required
                  </Badge>
                </div>
              </div>

              <div className="border-t border-border pt-5 space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.06em] text-text-secondary uppercase">
                  Compact Size (Tables & Cards)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" size="sm">
                    Scheduled
                  </Badge>
                  <Badge variant="info" size="sm">
                    In Progress
                  </Badge>
                  <Badge variant="warning" size="sm">
                    Low Stock
                  </Badge>
                  <Badge variant="success" size="sm">
                    Paid
                  </Badge>
                  <Badge variant="danger" size="sm">
                    Cancelled
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* 6. Cards */}
        <section id="cards" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="06 · Components"
            title="Cards & Responsive Composition"
            description="Consistent surface containers with hairline borders, subtle shadows, and optional header and footer regions. Resize to test 375px, 768px, and 1440px breakpoints."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <div className="space-y-2">
                <Badge variant="info" size="sm" dot>
                  In Progress
                </Badge>
                <h3 className="motrix-card-title pt-1">Standard Card</h3>
                <p className="motrix-supporting">
                  Simple surface container with balanced padding, subtle shadow,
                  and crisp border contrast against the slate canvas.
                </p>
              </div>
            </Card>

            <Card
              header={
                <div className="flex items-center justify-between gap-2">
                  <h3 className="motrix-card-title">With Header & Footer</h3>
                  <Badge variant="success" size="sm">
                    Verified
                  </Badge>
                </div>
              }
              footer={
                <div className="flex items-center justify-between gap-2">
                  <span className="motrix-meta">Job #MTX-2041</span>
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              }
            >
              <p className="motrix-supporting">
                Optional header and footer slots keep metadata, statuses, and
                actions cleanly separated from primary content.
              </p>
            </Card>

            <Card
              interactive
              className="md:col-span-2 lg:col-span-1"
              header={
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent-hover">
                    <Car className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="motrix-card-title truncate">
                      Toyota Corolla 2021
                    </h3>
                    <p className="motrix-meta truncate">
                      Plate AA-3-88210 · Hover sample
                    </p>
                  </div>
                </div>
              }
              footer={
                <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Est. 2h 30m
                  </span>
                  <Badge variant="warning" size="sm" dot>
                    Quality Check
                  </Badge>
                </div>
              }
            >
              <p className="motrix-supporting">
                Interactive cards subtly elevate border contrast and shadow on
                hover without distracting animations.
              </p>
            </Card>
          </div>
        </section>

        {/* 7. Extended UI Components */}
        <section id="more-components" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="07 · Components"
            title="Extended UI Components"
            description="Reusable form controls, navigation elements, dialogs, data displays, and interactive utilities."
          />

          {/* Select and Textarea */}
          <Card header={<h3 className="motrix-card-title">Form Controls</h3>}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Select
                label="Vehicle Type"
                value={selectedVehicle}
                onChange={(event) => setSelectedVehicle(event.target.value)}
                options={[
                  { value: "car", label: "Car" },
                  { value: "truck", label: "Truck" },
                  { value: "motorcycle", label: "Motorcycle" },
                ]}
                helperText="Select a vehicle category."
              />

              <Textarea
                label="Additional Notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Enter service notes..."
                rows={3}
                helperText="Add extra information about the vehicle."
              />
            </div>
          </Card>

          {/* Modal and Confirm Dialog */}
          <Card header={<h3 className="motrix-card-title">Dialogs</h3>}>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>

              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                Open Confirmation
              </Button>
            </div>
          </Card>

          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Vehicle Details"
            size="md"
            footer={<Button onClick={() => setModalOpen(false)}>Close</Button>}
          >
            <p className="motrix-body">
              This is a reusable MOTRIX modal component. You can place forms,
              information, or other content here.
            </p>
          </Modal>

          <ConfirmDialog
            isOpen={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            onConfirm={() => setConfirmOpen(false)}
            title="Confirm Action"
            message="Are you sure you want to continue?"
            confirmText="Confirm"
            cancelText="Cancel"
            variant="danger"
          />

          {/* Pagination */}
          <Card header={<h3 className="motrix-card-title">Pagination</h3>}>
            <div className="space-y-4">
              <p className="motrix-supporting">Current page: {currentPage}</p>

              <Pagination
                currentPage={currentPage}
                totalPages={5}
                onPageChange={setCurrentPage}
              />
            </div>
          </Card>

          {/* Data Table */}
          <Card header={<h3 className="motrix-card-title">Data Table</h3>}>
            <DataTable
              columns={[
                { key: "vehicle", label: "Vehicle", sortable: true },
                { key: "plate", label: "License Plate", sortable: true },
                { key: "status", label: "Status" },
              ]}
              data={[
                {
                  vehicle: "Toyota Corolla",
                  plate: "AA-12345",
                  status: "In Service",
                },
                {
                  vehicle: "Hyundai Tucson",
                  plate: "AA-67890",
                  status: "Completed",
                },
                {
                  vehicle: "Honda Civic",
                  plate: "AA-54321",
                  status: "Pending",
                },
              ]}
              emptyMessage="No vehicles found."
            />
          </Card>

          {/* Dropdown */}
          <Card header={<h3 className="motrix-card-title">Dropdown Menu</h3>}>
            <Dropdown
              label="Vehicle Actions"
              items={[
                { label: "View Details", onClick: () => {} },
                { label: "Edit Vehicle", onClick: () => {} },
                { label: "Delete Vehicle", onClick: () => {} },
              ]}
            />
          </Card>

          {/* Tabs */}
          <Card header={<h3 className="motrix-card-title">Tabs Navigation</h3>}>
            <Tabs
              tabs={[
                {
                  value: "overview",
                  label: "Overview",
                  content: <p>Vehicle overview information.</p>,
                },
                {
                  value: "maintenance",
                  label: "Maintenance",
                  content: <p>Vehicle maintenance history.</p>,
                },
                {
                  value: "history",
                  label: "History",
                  content: <p>Previous vehicle activities.</p>,
                },
              ]}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </Card>

          {/* Avatar and Tooltip */}
          <Card
            header={<h3 className="motrix-card-title">Avatar & Tooltip</h3>}
          >
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <Avatar name="Abdulhamid Jemal" size="lg" />
                <div>
                  <p className="font-semibold text-primary">Abdulhamid Jemal</p>
                  <p className="text-sm text-text-secondary">Administrator</p>
                </div>
              </div>

              <Tooltip content="Create a new vehicle" position="top">
                <Button variant="outline">Hover for Information</Button>
              </Tooltip>
            </div>
          </Card>
        </section>

        {/* 8. Spacing, Radius & Elevation */}
        <section id="foundations" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="08 · Tokens"
            title="Spacing, Radius & Elevation"
            description="Standardized scale values keeping margins, corners, and shadows uniform across all five team members' modules."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card header={<h3 className="motrix-card-title">Spacing Scale</h3>}>
              <div className="space-y-2.5">
                {SPACING_TOKENS.map((item) => (
                  <div key={item.token} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 font-mono text-xs text-text-secondary">
                      {item.token}
                    </span>
                    <span className="w-10 shrink-0 text-right font-mono text-xs font-medium text-primary">
                      {item.value}
                    </span>
                    <div className="flex-1 overflow-hidden">
                      <div
                        className="h-3 rounded-sm bg-accent"
                        style={{ width: item.width, maxWidth: "100%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex flex-col gap-6">
              <Card
                header={<h3 className="motrix-card-title">Border Radius</h3>}
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {RADIUS_TOKENS.map((item) => (
                    <div key={item.token} className="space-y-2">
                      <div
                        className={`flex h-14 items-center justify-center border border-border-strong bg-surface-muted font-mono text-xs font-semibold text-primary ${item.className}`}
                      >
                        {item.value}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-primary">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-text-secondary">
                          {item.usage}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                header={
                  <h3 className="motrix-card-title">Elevation / Shadows</h3>
                }
              >
                <div className="grid grid-cols-2 gap-3">
                  {SHADOW_TOKENS.map((item) => (
                    <div
                      key={item.token}
                      className={`rounded-md border border-border bg-surface p-3.5 ${item.className}`}
                    >
                      <p className="text-xs font-semibold text-primary">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                        {item.token}
                      </p>
                      <p className="mt-1.5 text-[11px] text-text-secondary">
                        {item.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-primary">
            MOTRIX — Drive In. We Take Care.
          </p>
          <p>
            Design System v1.0 · Temporary development preview route
            (/design-system)
          </p>
        </div>
      </footer>
    </div>
  );
}
