import { Button, Card, Form, Logo, Wrapper } from "./styles";
import logomeme from "../../assets/logo_meme.png";
import { useEffect, useState } from "react";
import qs from "qs";
import TitleComponent from "../components/Title";
import TemplateComponent from "../components/Template";

export default function Home() {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [boxes, setBoxes] = useState([]);
  const [generatedMeme, setGeneratedMeme] = useState(null);

  useEffect(() => {
    (async () => {
      const response = await fetch("https://api.imgflip.com/get_memes");
      const result = await response.json();
      setTemplates(result.data.memes);
    })();
  }, []);

  function handleSelectedTemplate(template) {
    setSelectedTemplate(template);
    setBoxes([]);
  }

  //currying -> função que retorna outra função
  const handleInputChange = (index) => (e) => {
    const newValues = boxes;
    newValues[index] = e.target.value;
    setBoxes(newValues);
  };

  async function handleSubmit(e) {
    e.preventDefault();

    if (!selectedTemplate) return;

    const params = qs.stringify({
      template_id: selectedTemplate.id,
      username: "workshop_yuri",
      password: "workshop_yuri",
      boxes: boxes.map((text) => ({ text })),
    });

    const response = await fetch(
      `https://api.imgflip.com/caption_image?${params}`,
    );
    const result = await response.json();
    setGeneratedMeme(result.data.url);
  }

  function handleReset() {
    setSelectedTemplate(null);
    setBoxes([]);
    setGeneratedMeme(null);
  }

  return (
    <Wrapper>
      <Logo src={logomeme} alt="Logo meme" />
      <Card>
        {generatedMeme && (
          <>
            <img src={generatedMeme} alt="seu meme gerado!" width={500} />
            <Button type="button" onClick={handleReset}>
              Criar outro meme
            </Button>
          </>
        )}

        {!generatedMeme && (
          <>
            <TitleComponent>Selecione um template</TitleComponent>

            <TemplateComponent
              templates={templates}
              handleSelectedTemplate={handleSelectedTemplate}
              selectedTemplate={selectedTemplate}
            />

            {selectedTemplate && (
              <>
                <TitleComponent>Textos</TitleComponent>
                <Form onSubmit={handleSubmit}>
                  {new Array(selectedTemplate.box_count)
                    .fill("")
                    .map((teste, index) => (
                      <input
                        type="text"
                        key={index}
                        placeholder={`Texto ${index + 1}`}
                        onChange={handleInputChange(index)}
                      />
                    ))}

                  <Button type="submit">Gerar meme!</Button>
                </Form>
              </>
            )}
          </>
        )}
      </Card>
    </Wrapper>
  );
}
