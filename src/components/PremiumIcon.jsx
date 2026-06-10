import {
  Heart,
  Brain,
  Bug,
  Leaf,
  Droplet,
  Stethoscope,
  Activity,
  BarChart3,
  Coins,
  FolderArchive,
  Megaphone,
  Hourglass,
  Globe,
  Target,
  Package,
  Car,
  TrendingUp,
  Hospital,
  Factory,
  Building,
  User,
  Search,
  GraduationCap,
  Users,
  Map,
  ClipboardList,
  Trophy,
  Check,
  AlertTriangle,
  Flag,
  Star
} from 'lucide-react';

const iconMap = {
  // Products / Therapeutic areas
  '❤️': Heart,
  'heart': Heart,
  '🧠': Brain,
  'brain': Brain,
  '🦠': Bug,
  'bug': Bug,
  'virus': Bug,
  '🌿': Leaf,
  'leaf': Leaf,
  'sprout': Leaf,
  '💧': Droplet,
  'droplet': Droplet,
  '🩺': Stethoscope,
  'stethoscope': Stethoscope,

  // DOC Poles
  '🏃': Activity,
  'activity': Activity,
  'run': Activity,
  '📊': BarChart3,
  'bar-chart': BarChart3,
  '💰': Coins,
  'coins': Coins,
  'money': Coins,
  '🗂️': FolderArchive,
  'folder': FolderArchive,
  'archive': FolderArchive,
  'clipboard': ClipboardList,
  '📋': ClipboardList,
  '📣': Megaphone,
  'megaphone': Megaphone,

  // Bilan / Difficulties
  '⏳': Hourglass,
  'hourglass': Hourglass,
  'time': Hourglass,
  '🌍': Globe,
  'globe': Globe,
  'world': Globe,
  '🎯': Target,
  'target': Target,
  '📦': Package,
  'package': Package,
  'box': Package,
  '🚗': Car,
  'car': Car,
  '📈': TrendingUp,
  'trending-up': TrendingUp,
  '🏥': Hospital,
  'hospital': Hospital,
  '🏭': Factory,
  'factory': Factory,
  '🏢': Building,
  'building': Building,
  '👤': User,
  'user': User,
  '🔍': Search,
  'search': Search,
  '🎓': GraduationCap,
  'graduation-cap': GraduationCap,
  'school': GraduationCap,
  '👥': Users,
  'users': Users,
  'group': Users,
  '🗺️': Map,
  'map': Map,
  '🏆': Trophy,
  'trophy': Trophy,
  '✅': Check,
  'check': Check,
  '⚠': AlertTriangle,
  'warning': AlertTriangle,
  'alert': AlertTriangle,
  '⭐': Star,
  'star': Star,
  '★': Star,
  '🇩🇿': Flag, // Algérie
  '🇯🇴': Flag, // Jordanie
  '🇩🇰': Flag, // Danemark
  '🇩🇪': Flag, // Allemagne
  '🇫🇷': Flag, // France
};

export default function PremiumIcon({ name, size = 24, className = '', ...props }) {
  const IconComponent = iconMap[name] || iconMap[name?.trim()] || null;
  if (!IconComponent) {
    // If not found in map, check if it's a flag emoji and return Flag
    if (typeof name === 'string' && name.match(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/)) {
      const FlagIcon = iconMap['🇩🇿'];
      return <FlagIcon size={size} className={className} {...props} />;
    }
    return null;
  }
  return <IconComponent size={size} className={className} {...props} />;
}
