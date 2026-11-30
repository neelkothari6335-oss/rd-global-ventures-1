import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
export function render(url) {
  const html = renderToString(React.createElement(StaticRouter, { location: url }, React.createElement(App)));
  // Ensure every rendered image has an alt attribute, including CMS/editorial media.
  return html.replace(/<img\\b(?![^>]*\\balt=)([^>]*)>/gi, (tag, attrs) => {
    const src = attrs.match(/\\bsrc="([^"]+)"/i)?.[1] || "";
    const file = src.split(/[/?#]/).filter(Boolean).pop() || "";
    const description = file
      .replace(/\\.[a-z0-9]+$/i, "")
      .replace(/[-_]+/g, " ")
      .trim();
    const alt = description
      ? ` alt="${description.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`
      : ' alt="Image from RD Global Ventures"';
    return `<img${alt}${attrs}>`;
  });
}
