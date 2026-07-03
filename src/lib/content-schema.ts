/**
 * Content schema — defines every editable field for every page.
 * Used by the admin /pages/[slug] editor to render the correct inputs.
 */

export type FieldType = "text" | "textarea" | "image" | "json-array" | "url";

export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  itemFields?: Omit<FieldDef, "itemFields">[]; // for json-array items
};

export type SectionDef = {
  title: string;
  fields: FieldDef[];
};

export type PageSchema = {
  slug: string;
  label: string;
  sections: SectionDef[];
};

export const CONTENT_SCHEMA: PageSchema[] = [
  // ── HOME ────────────────────────────────────────────────────────────────────
  {
    slug: "home",
    label: "Home",
    sections: [
      {
        title: "Hero Section",
        fields: [
          { key: "home.hero.image", label: "Hero Background Image", type: "image" },
          { key: "home.hero.pill", label: "Pill Text (above title)", type: "text", placeholder: "Rwanda Trading Company" },
          { key: "home.hero.title", label: "Hero Title", type: "textarea", placeholder: "Specialty Coffee from the Heart of Rwanda" },
          { key: "home.hero.subtitle", label: "Hero Subtitle", type: "textarea" },
          { key: "home.hero.cta1", label: "Primary Button Text", type: "text" },
          { key: "home.hero.cta2", label: "Secondary Button Text", type: "text" },
        ],
      },
      {
        title: "Mission Section",
        fields: [
          { key: "home.mission.image1", label: "Primary Image", type: "image" },
          { key: "home.mission.image2", label: "Secondary (small overlay) Image", type: "image" },
          { key: "home.mission.eyebrow", label: "Eyebrow Text", type: "text" },
          { key: "home.mission.title", label: "Section Title", type: "textarea" },
          { key: "home.mission.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "home.mission.paragraph2", label: "Paragraph 2", type: "textarea" },
          {
            key: "home.mission.bullets", label: "Bullet Points", type: "json-array",
            itemFields: [{ key: "text", label: "Bullet Text", type: "text" }],
          },
        ],
      },
      {
        title: "Statistics Bar",
        fields: [
          { key: "home.stat.0.value", label: "Stat 1 — Value", type: "text", placeholder: "70k+" },
          { key: "home.stat.0.label", label: "Stat 1 — Label", type: "text", placeholder: "Partner Farmers" },
          { key: "home.stat.1.value", label: "Stat 2 — Value", type: "text", placeholder: "33" },
          { key: "home.stat.1.label", label: "Stat 2 — Label", type: "text", placeholder: "Washing Stations" },
          { key: "home.stat.2.value", label: "Stat 3 — Value", type: "text", placeholder: "100%" },
          { key: "home.stat.2.label", label: "Stat 3 — Label", type: "text", placeholder: "Traceable Lots" },
          { key: "home.stat.3.value", label: "Stat 4 — Value", type: "text", placeholder: "15+" },
          { key: "home.stat.3.label", label: "Stat 4 — Label", type: "text", placeholder: "Years of Excellence" },
        ],
      },
      {
        title: "Community CTA Section",
        fields: [
          { key: "home.community.image", label: "Background Image", type: "image" },
          { key: "home.community.pill", label: "Pill Text", type: "text" },
          { key: "home.community.title", label: "Title", type: "textarea" },
          { key: "home.community.body", label: "Body Text", type: "textarea" },
          { key: "home.community.cta", label: "Button Text", type: "text" },
        ],
      },
    ],
  },

  // ── ABOUT ───────────────────────────────────────────────────────────────────
  {
    slug: "about",
    label: "About",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "about.hero.image", label: "Hero Image", type: "image" },
          { key: "about.hero.eyebrow", label: "Eyebrow", type: "text" },
          { key: "about.hero.title", label: "Title", type: "textarea" },
          { key: "about.hero.subtitle", label: "Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Our Journey",
        fields: [
          { key: "about.journey.image", label: "Journey Image", type: "image" },
          { key: "about.journey.established", label: "Established Year Badge", type: "text", placeholder: "Est. 2009" },
          { key: "about.journey.title", label: "Section Title", type: "textarea" },
          { key: "about.journey.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "about.journey.paragraph2", label: "Paragraph 2", type: "textarea" },
          { key: "about.journey.paragraph3", label: "Paragraph 3", type: "textarea" },
        ],
      },
      {
        title: "Quality Section",
        fields: [
          { key: "about.quality.image", label: "Quality Image", type: "image" },
          { key: "about.quality.eyebrow", label: "Eyebrow", type: "text" },
          { key: "about.quality.title", label: "Title", type: "textarea" },
          { key: "about.quality.intro", label: "Intro Paragraph", type: "textarea" },
          {
            key: "about.quality.points", label: "Quality Points", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
            ],
          },
        ],
      },
      {
        title: "Mission, Vision & Values",
        fields: [
          { key: "about.values.mission.title", label: "Mission Title", type: "text" },
          { key: "about.values.mission.body", label: "Mission Body", type: "textarea" },
          { key: "about.values.vision.title", label: "Vision Title", type: "text" },
          { key: "about.values.vision.body", label: "Vision Body", type: "textarea" },
          { key: "about.values.corevalues.title", label: "Core Values Title", type: "text" },
          {
            key: "about.values.corevalues.list", label: "Core Values List", type: "json-array",
            itemFields: [
              { key: "term", label: "Value Name", type: "text" },
              { key: "def", label: "Definition", type: "textarea" },
            ],
          },
        ],
      },
    ],
  },

  // ── IMPACT ──────────────────────────────────────────────────────────────────
  {
    slug: "impact",
    label: "Farmer Impact",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "impact.hero.image", label: "Hero Image", type: "image" },
          { key: "impact.hero.eyebrow", label: "Eyebrow", type: "text" },
          { key: "impact.hero.title", label: "Title", type: "text" },
          { key: "impact.hero.subtitle", label: "Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Sustainable Future Section",
        fields: [
          { key: "impact.sustainable.title", label: "Title", type: "textarea" },
          { key: "impact.sustainable.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "impact.sustainable.paragraph2", label: "Paragraph 2", type: "textarea" },
        ],
      },
      {
        title: "Programs (Empowering Communities)",
        fields: [
          {
            key: "impact.programs", label: "Programs", type: "json-array",
            itemFields: [
              { key: "title", label: "Program Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
              { key: "image", label: "Image", type: "image" },
            ],
          },
        ],
      },
      {
        title: "Farmer Testimonials",
        fields: [
          {
            key: "impact.testimonials", label: "Testimonials", type: "json-array",
            itemFields: [
              { key: "quote", label: "Quote", type: "textarea" },
              { key: "name", label: "Name", type: "text" },
              { key: "role", label: "Role / Station", type: "text" },
            ],
          },
        ],
      },
      {
        title: "Environmental Stewardship",
        fields: [
          { key: "impact.environment.image", label: "Environment Image", type: "image" },
          {
            key: "impact.environment.items", label: "Environment Items", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
            ],
          },
        ],
      },
      {
        title: "Impact Stories",
        fields: [
          {
            key: "impact.stories", label: "Stories", type: "json-array",
            itemFields: [
              { key: "date", label: "Date", type: "text" },
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Body", type: "textarea" },
              { key: "image", label: "Image", type: "image" },
            ],
          },
        ],
      },
    ],
  },

  // ── SOURCING ─────────────────────────────────────────────────────────────────
  {
    slug: "sourcing",
    label: "Sourcing",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "sourcing.hero.image", label: "Hero Image", type: "image" },
          { key: "sourcing.hero.title", label: "Hero Title", type: "text" },
          { key: "sourcing.hero.subtitle", label: "Hero Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Content Split Section",
        fields: [
          { key: "sourcing.split.image", label: "Content Image", type: "image" },
          { key: "sourcing.split.title", label: "Section Title", type: "textarea" },
          { key: "sourcing.split.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "sourcing.split.paragraph2", label: "Paragraph 2", type: "textarea" },
        ],
      },
      {
        title: "Feature Cards",
        fields: [
          {
            key: "sourcing.features", label: "Features", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
            ],
          },
        ],
      },
    ],
  },

  // ── PROCESSING ───────────────────────────────────────────────────────────────
  {
    slug: "processing",
    label: "Processing",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "processing.hero.image", label: "Hero Image", type: "image" },
          { key: "processing.hero.title", label: "Hero Title", type: "text" },
          { key: "processing.hero.subtitle", label: "Hero Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Content Split Section",
        fields: [
          { key: "processing.split.image", label: "Content Image", type: "image" },
          { key: "processing.split.title", label: "Section Title", type: "textarea" },
          { key: "processing.split.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "processing.split.paragraph2", label: "Paragraph 2", type: "textarea" },
        ],
      },
      {
        title: "Feature Cards",
        fields: [
          {
            key: "processing.features", label: "Features", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
            ],
          },
        ],
      },
    ],
  },

  // ── EXPORT ───────────────────────────────────────────────────────────────────
  {
    slug: "export",
    label: "Export",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "export.hero.image", label: "Hero Image", type: "image" },
          { key: "export.hero.title", label: "Hero Title", type: "text" },
          { key: "export.hero.subtitle", label: "Hero Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Content Split Section",
        fields: [
          { key: "export.split.image", label: "Content Image", type: "image" },
          { key: "export.split.title", label: "Section Title", type: "textarea" },
          { key: "export.split.paragraph1", label: "Paragraph 1", type: "textarea" },
          { key: "export.split.paragraph2", label: "Paragraph 2", type: "textarea" },
        ],
      },
      {
        title: "Feature Cards",
        fields: [
          {
            key: "export.features", label: "Features", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
            ],
          },
        ],
      },
    ],
  },

  // ── RESOURCES ────────────────────────────────────────────────────────────────
  {
    slug: "resources",
    label: "Resources",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "resources.hero.image", label: "Hero Image", type: "image" },
          { key: "resources.hero.title", label: "Hero Title", type: "text" },
          { key: "resources.hero.subtitle", label: "Hero Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Coffee Varieties",
        fields: [
          {
            key: "resources.varieties", label: "Varieties", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
              { key: "image", label: "Image", type: "image" },
              { key: "tags", label: "Tags (comma separated)", type: "text" },
            ],
          },
        ],
      },
      {
        title: "Processing Methods",
        fields: [
          {
            key: "resources.methods", label: "Methods", type: "json-array",
            itemFields: [
              { key: "title", label: "Title", type: "text" },
              { key: "body", label: "Description", type: "textarea" },
              { key: "image", label: "Image", type: "image" },
              { key: "tags", label: "Tags (comma separated)", type: "text" },
            ],
          },
        ],
      },
      {
        title: "Documents (Downloads)",
        fields: [
          {
            key: "resources.documents", label: "Documents", type: "json-array",
            itemFields: [
              { key: "name", label: "Document Name", type: "text" },
              { key: "meta", label: "File Info (e.g. PDF · 2.4 MB)", type: "text" },
              { key: "url", label: "Download URL or File", type: "image" },
            ],
          },
        ],
      },
    ],
  },

  // ── CONTACT ──────────────────────────────────────────────────────────────────
  {
    slug: "contact",
    label: "Contact",
    sections: [
      {
        title: "Hero",
        fields: [
          { key: "contact.hero.image", label: "Hero Image", type: "image" },
          { key: "contact.hero.title", label: "Title", type: "text" },
          { key: "contact.hero.subtitle", label: "Subtitle", type: "textarea" },
        ],
      },
      {
        title: "Contact Details",
        fields: [
          { key: "contact.address", label: "Office Address", type: "textarea", placeholder: "Kigali, Masoro\nPEZ Phase 1, Rwanda" },
          { key: "contact.email", label: "Email Address", type: "text", placeholder: "traffic@rwandatc.com" },
          { key: "contact.phone", label: "Phone Number", type: "text", placeholder: "+250 733311300" },
          { key: "contact.linkedin", label: "LinkedIn URL", type: "url" },
          { key: "contact.instagram", label: "Instagram URL", type: "url" },
        ],
      },
    ],
  },
];
