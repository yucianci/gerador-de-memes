import { Templates } from "../../Home/styles";

export default function TemplateComponent({
  templates,
  handleSelectedTemplate,
  selectedTemplate,
}) {
  return (
    <Templates>
      {templates.map((template) => (
        <button
          key={template.id}
          type="button"
          onClick={() => handleSelectedTemplate(template)}
          className={template.id === selectedTemplate?.id ? "selected" : ""}
        >
          <img src={template.url} alt={template.name} />
        </button>
      ))}
    </Templates>
  );
}
