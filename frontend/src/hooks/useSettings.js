import { siteSettings } from '../config/siteSettings';

export default function useSettings() {
  return {
    settings: siteSettings,
    loading: false
  };
}