/* Image imports in layouts resolve to the asset's URL (Vite / Storybook). */
declare module "*.svg" {
	const src: string;
	export default src;
}

declare module "*.png" {
	const src: string;
	export default src;
}
