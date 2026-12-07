/**
 * Keep in sync with src/lib/sanity/project.ts.
 * Studio cannot import from the Astro app, so the lock lives in both places.
 */
export const VAIFOOU_SANITY_PROJECT_ID = '2481svtr';

export function vaifoouSanityProjectId(fromEnv: string | undefined): string {
  const projectId = fromEnv?.trim() ?? '';
  if (projectId && projectId !== VAIFOOU_SANITY_PROJECT_ID) {
    throw new Error(
      `Refusing Sanity project "${projectId}". Vaifoou Construction Studio is locked to ${VAIFOOU_SANITY_PROJECT_ID}. Do not deploy or log this Studio into another project.`
    );
  }
  return VAIFOOU_SANITY_PROJECT_ID;
}
