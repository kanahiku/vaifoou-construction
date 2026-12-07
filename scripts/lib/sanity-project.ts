/**
 * Vaifoou Construction's Sanity project. The id is public; tokens stay in env.
 * Scripts refuse any other id so a copied .env cannot export or write another client's project.
 */
export const VAIFOOU_SANITY_PROJECT_ID = '2481svtr';
export const VAIFOOU_SITE_FOLDER = 'vaifoou-construction';

export function vaifoouSanityProjectId(fromEnv: string | undefined): string {
  const projectId = fromEnv?.trim() ?? '';
  if (projectId && projectId !== VAIFOOU_SANITY_PROJECT_ID) {
    throw new Error(
      `Refusing Sanity project "${projectId}". Vaifoou Construction is locked to ${VAIFOOU_SANITY_PROJECT_ID}.`
    );
  }
  return VAIFOOU_SANITY_PROJECT_ID;
}
