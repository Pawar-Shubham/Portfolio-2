/// <reference path="../pb_data/types.d.ts" />

onRecordEnrich((e) => {
  if (e.collection?.name !== "project_inquiries") {
    return;
  }

  const authRecord = e.requestInfo?.auth;
  const isSuperuser = authRecord?.isSuperuser?.() ?? false;

  if (!isSuperuser) {
    e.record.set("name", "[redacted]");
    e.record.set("email", "[redacted]");
    e.record.set("company", "[redacted]");
    e.record.set("message", "[redacted]");
  }
});
