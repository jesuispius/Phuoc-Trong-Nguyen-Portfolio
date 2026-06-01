import React from "react";

/* Parses a lightweight inline markup into React nodes.
   Supported tokens (nestable):
     [[hl:...]]     -> <span class="hl">          brush highlight
     [[muted:...]]  -> <span class="muted">       muted text
     [[accent:...]] -> <span class="accent">      accent color
     [[white:...]]  -> <span class="text-white">  forced white
     [[b:...]]      -> <b>                          bold emphasis
*/
const TAGS = {
  hl: (children, key) => <span className="hl" key={key}>{children}</span>,
  muted: (children, key) => <span className="muted" key={key}>{children}</span>,
  accent: (children, key) => <span className="accent" key={key}>{children}</span>,
  white: (children, key) => <span className="text-white" key={key}>{children}</span>,
  b: (children, key) => <b key={key}>{children}</b>,
};

const OPEN = /\[\[(\w+):/g;

export function renderRich(input) {
  if (input == null) return null;
  const [nodes] = parse(String(input), 0);
  return nodes;
}

/* Returns [nodes, endIndex] — parses until the matching `]]` of the
   enclosing token, or end of string at depth 0. */
function parse(str, start) {
  const nodes = [];
  let text = "";
  let i = start;
  let key = 0;

  const flush = () => {
    if (text) {
      nodes.push(text);
      text = "";
    }
  };

  while (i < str.length) {
    // closing of an enclosing token
    if (str[i] === "]" && str[i + 1] === "]") {
      flush();
      return [nodes, i + 2];
    }
    // opening token?
    OPEN.lastIndex = i;
    const m = OPEN.exec(str);
    if (m && m.index === i && TAGS[m[1]]) {
      flush();
      const [children, next] = parse(str, OPEN.lastIndex);
      nodes.push(TAGS[m[1]](children, `t${key++}`));
      i = next;
      continue;
    }
    text += str[i];
    i += 1;
  }
  flush();
  return [nodes, i];
}
