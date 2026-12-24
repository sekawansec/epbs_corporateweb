export const isDevelopment = process.env.NODE_ENV === 'development';
export function canDisplayContent(status: 'draft' | 'verified') {
  return status === 'verified' || isDevelopment;
}
