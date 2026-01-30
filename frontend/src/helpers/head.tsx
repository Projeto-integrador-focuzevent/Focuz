import React from "react";

interface HeadProps {
  title: string;
  description?: string;
}

const Head: React.FC<HeadProps> = ({ title, description }) => {
  React.useEffect(() => {
    document.title = title + " | Focuz";

    const metaDescription = document.querySelector("meta[name='description']");
    if (metaDescription) {
      metaDescription.setAttribute("content", description || "");
    }
  }, [title, description]);

  return <></>;
};

export default Head;
