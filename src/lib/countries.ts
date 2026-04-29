export interface Country {
  code: string;
  name: string;
  flag: string;
  currency: string; // symbol
}

// Curated ISO 3166 list with flag emojis and primary currency symbol.
export const COUNTRIES: Country[] = [
  { code: "IN", name: "India", flag: "🇮🇳", currency: "₹" },
  { code: "US", name: "United States", flag: "🇺🇸", currency: "$" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "£" },
  { code: "CA", name: "Canada", flag: "🇨🇦", currency: "C$" },
  { code: "AU", name: "Australia", flag: "🇦🇺", currency: "A$" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", currency: "د.إ" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", currency: "S$" },
  { code: "DE", name: "Germany", flag: "🇩🇪", currency: "€" },
  { code: "FR", name: "France", flag: "🇫🇷", currency: "€" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", currency: "€" },
  { code: "ES", name: "Spain", flag: "🇪🇸", currency: "€" },
  { code: "IT", name: "Italy", flag: "🇮🇹", currency: "€" },
  { code: "IE", name: "Ireland", flag: "🇮🇪", currency: "€" },
  { code: "PT", name: "Portugal", flag: "🇵🇹", currency: "€" },
  { code: "BE", name: "Belgium", flag: "🇧🇪", currency: "€" },
  { code: "AT", name: "Austria", flag: "🇦🇹", currency: "€" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", currency: "CHF" },
  { code: "SE", name: "Sweden", flag: "🇸🇪", currency: "kr" },
  { code: "NO", name: "Norway", flag: "🇳🇴", currency: "kr" },
  { code: "DK", name: "Denmark", flag: "🇩🇰", currency: "kr" },
  { code: "FI", name: "Finland", flag: "🇫🇮", currency: "€" },
  { code: "PL", name: "Poland", flag: "🇵🇱", currency: "zł" },
  { code: "CZ", name: "Czechia", flag: "🇨🇿", currency: "Kč" },
  { code: "JP", name: "Japan", flag: "🇯🇵", currency: "¥" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", currency: "₩" },
  { code: "CN", name: "China", flag: "🇨🇳", currency: "¥" },
  { code: "HK", name: "Hong Kong", flag: "🇭🇰", currency: "HK$" },
  { code: "TW", name: "Taiwan", flag: "🇹🇼", currency: "NT$" },
  { code: "TH", name: "Thailand", flag: "🇹🇭", currency: "฿" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", currency: "RM" },
  { code: "ID", name: "Indonesia", flag: "🇮🇩", currency: "Rp" },
  { code: "PH", name: "Philippines", flag: "🇵🇭", currency: "₱" },
  { code: "VN", name: "Vietnam", flag: "🇻🇳", currency: "₫" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", currency: "₨" },
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", currency: "৳" },
  { code: "LK", name: "Sri Lanka", flag: "🇱🇰", currency: "Rs" },
  { code: "NP", name: "Nepal", flag: "🇳🇵", currency: "₨" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", currency: "NZ$" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", currency: "R" },
  { code: "NG", name: "Nigeria", flag: "🇳🇬", currency: "₦" },
  { code: "KE", name: "Kenya", flag: "🇰🇪", currency: "KSh" },
  { code: "EG", name: "Egypt", flag: "🇪🇬", currency: "£" },
  { code: "MA", name: "Morocco", flag: "🇲🇦", currency: "د.م." },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", currency: "﷼" },
  { code: "QA", name: "Qatar", flag: "🇶🇦", currency: "﷼" },
  { code: "KW", name: "Kuwait", flag: "🇰🇼", currency: "د.ك" },
  { code: "OM", name: "Oman", flag: "🇴🇲", currency: "﷼" },
  { code: "BH", name: "Bahrain", flag: "🇧🇭", currency: ".د.ب" },
  { code: "TR", name: "Turkey", flag: "🇹🇷", currency: "₺" },
  { code: "IL", name: "Israel", flag: "🇮🇱", currency: "₪" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", currency: "$" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", currency: "R$" },
  { code: "AR", name: "Argentina", flag: "🇦🇷", currency: "$" },
  { code: "CL", name: "Chile", flag: "🇨🇱", currency: "$" },
  { code: "CO", name: "Colombia", flag: "🇨🇴", currency: "$" },
  { code: "PE", name: "Peru", flag: "🇵🇪", currency: "S/." },
  { code: "RU", name: "Russia", flag: "🇷🇺", currency: "₽" },
  { code: "UA", name: "Ukraine", flag: "🇺🇦", currency: "₴" },
  { code: "GR", name: "Greece", flag: "🇬🇷", currency: "€" },
  { code: "RO", name: "Romania", flag: "🇷🇴", currency: "lei" },
  { code: "HU", name: "Hungary", flag: "🇭🇺", currency: "Ft" },
  { code: "OTHER", name: "Other / Not listed", flag: "🌍", currency: "$" },
];

export function getCurrencyByCountry(code?: string): string {
  if (!code) return "₹";
  return COUNTRIES.find((c) => c.code === code)?.currency ?? "$";
}
