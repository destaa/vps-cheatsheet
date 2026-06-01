import CodeBlock from './CodeBlock';

function renderInline(text) {
  // **bold** and `code` inline rendering
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`'))
      return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

export default function SectionContent({ blocks }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {

          case 'p':
            return <p key={i}>{renderInline(block.text)}</p>;

          case 'h3':
            return <h3 key={i}>{block.text}</h3>;

          case 'h4':
            return <h4 key={i}>{block.text}</h4>;

          case 'code':
            return <CodeBlock key={i} text={block.text} />;

          case 'output':
            return <CodeBlock key={i} text={block.text} isOutput />;

          case 'warn':
            return (
              <blockquote key={i}>
                <p>⚠️ {renderInline(block.text)}</p>
              </blockquote>
            );

          case 'note':
            return (
              <blockquote key={i} className="note">
                <p>💡 {renderInline(block.text)}</p>
              </blockquote>
            );

          case 'hr':
            return <hr key={i} />;

          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={i} className="steps">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            );

          // Numbered step list where items can have label, desc, code, link
          case 'ol-step':
            return (
              <ol key={i} className="steps">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <strong>{item.label}</strong>
                    {item.link && (
                      <> — <a href={item.link} target="_blank" rel="noopener noreferrer">{item.link}</a></>
                    )}
                    {item.desc && (
                      <> {renderInline(item.desc)}</>
                    )}
                    {item.code && (
                      <CodeBlock text={item.code} />
                    )}
                  </li>
                ))}
              </ol>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
