// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  blog: create.doc("blog", {"mdx-syntax-reference.mdx": () => import("../content/blog/mdx-syntax-reference.mdx?collection=blog"), }),
};
export default browserCollections;