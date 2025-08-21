"use client";

const Renderer = ({ content }: { content: string[] }) => {
  return (
    <div>
      {content.map((entry, index) => (
        <p key={index}>{entry}</p>
      ))}
    </div>
  );
};

export { Renderer };
