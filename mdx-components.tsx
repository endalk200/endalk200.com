import type { MDXComponents } from "mdx/types";
import defaultComponents from "fumadocs-ui/mdx";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Mermaid } from "@/components/mermaid";

// Export the getMDXComponents function following Fumadocs recommended pattern
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultComponents,
    // Override img with ImageZoom for zoomable images
    img: (props) => <ImageZoom {...(props as any)} />,
    // Override pre with CodeBlock for better code syntax highlighting
    // Includes copy button, custom titles, and icons
    pre: ({ ref: _ref, ...props }) => (
      <CodeBlock {...props}>
        <Pre>{props.children}</Pre>
      </CodeBlock>
    ),
    // Add custom components
    Mermaid,
    ...components,
  };
}

// Also export useMDXComponents for compatibility with Next.js
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return getMDXComponents(components);
}
