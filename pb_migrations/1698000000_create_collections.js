/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    // --- project_inquiries ---
    const inquiries = new Collection({
      name: "project_inquiries",
      type: "base",
      schema: [
        {
          name: "name",
          type: "text",
          required: true,
          options: { min: 2, max: 120 },
        },
        {
          name: "email",
          type: "email",
          required: true,
        },
        {
          name: "company",
          type: "text",
          required: false,
          options: { min: 0, max: 200 },
        },
        {
          name: "services",
          type: "select",
          required: true,
          options: {
            maxSelect: 4,
            values: [
              "LLM Applications",
              "Computer Vision",
              "Machine Learning",
              "Document AI",
            ],
          },
        },
        {
          name: "budget",
          type: "select",
          required: true,
          options: {
            maxSelect: 1,
            values: [
              "Under $5k",
              "$5k – $15k",
              "$15k – $30k",
              "$30k – $50k",
              "$50k+",
            ],
          },
        },
        {
          name: "timeline",
          type: "select",
          required: true,
          options: {
            maxSelect: 1,
            values: [
              "Less than 1 month",
              "1 – 3 months",
              "3 – 6 months",
              "6+ months",
              "Not sure yet",
            ],
          },
        },
        {
          name: "message",
          type: "text",
          required: true,
          options: { min: 20, max: 5000 },
        },
        {
          name: "consent",
          type: "bool",
          required: true,
        },
        {
          name: "privacy_version",
          type: "text",
          required: true,
        },
        {
          name: "website",
          type: "text",
          required: false,
        },
      ],
      createRule:
        '@request.body.consent = true && @request.body.privacy_version = "2026-10" && @request.body.website = ""',
      listRule: null,
      viewRule: null,
      updateRule: null,
      deleteRule: null,
    });

    app.save(inquiries);

    // --- users (dormant auth collection) ---
    const users = new Collection({
      name: "users",
      type: "auth",
      schema: [],
      createRule: "",
      listRule: "id = @request.auth.id",
      viewRule: "id = @request.auth.id",
      updateRule: "id = @request.auth.id",
      deleteRule: "id = @request.auth.id",
    });

    app.save(users);
  },
  (app) => {
    const inquiries = app.findCollectionByNameOrId("project_inquiries");
    app.delete(inquiries);

    const users = app.findCollectionByNameOrId("users");
    app.delete(users);
  },
);
