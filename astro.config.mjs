import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
export default defineConfig({site:'https://academy.medical-boss.com', integrations:[mdx()], trailingSlash:'always'});