import draftMarkdown from "./projectDetailsContent.md?raw";

const excludedTitles = ["LightLink", "Evidence and confirmation items"];

function cleanTitle(value) {
  return value.replace(/^\d+\.\s*/, "").replace(/\s*[—-]\s*project record required$/i, "").trim();
}

function parseSectionBody(body) {
  const sections = [];
  let current = null;
  const flush = () => {
    if (current) sections.push(current);
  };

  body.split(/\r?\n/).forEach((line) => {
    if (line.startsWith("### ")) {
      flush();
      current = { heading: line.slice(4).trim(), blocks: [] };
    } else if (current && line.trim()) {
      current.blocks.push(line.trim());
    }
  });
  flush();
  return sections;
}

const projectDetails = draftMarkdown
  .split(/^##\s+/m)
  .slice(1)
  .map((section) => {
    const [heading, ...body] = section.split(/\r?\n/);
    return { title: cleanTitle(heading), sections: parseSectionBody(body.join("\n")) };
  })
  .filter(({ title, sections }) => !excludedTitles.some((excluded) => title.startsWith(excluded)) && sections.length > 0)
  .reduce((details, item) => ({ ...details, [item.title]: item.sections }), {});

export default projectDetails;
