/**
 * Vaifoou Construction's Sanity project. Public id (it ships in the Studio bundle).
 * Tokens stay in env. A different id is a hard failure: this repo must not
 * read or write any other client's project, dataset, or Studio.
 *
 * Keep in sync with studio/lib/project.ts and scripts/lib/sanity-project.ts.
 */
export const VAIFOOU_SANITY_PROJECT_ID = '2481svtr';

export function vaifoouSanityProjectId(fromEnv: string | undefined): string {
  const projectId = fromEnv?.trim() ?? '';
  if (projectId && projectId !== VAIFOOU_SANITY_PROJECT_ID) {
    throw new Error(
      `Refusing Sanity project "${projectId}". Vaifoou Construction is locked to ${VAIFOOU_SANITY_PROJECT_ID}. Do not point this repo at another Sanity project or Studio.`
    );
  }
  return VAIFOOU_SANITY_PROJECT_ID;
}
