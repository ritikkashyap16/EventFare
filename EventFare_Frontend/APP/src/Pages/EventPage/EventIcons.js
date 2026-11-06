
import {
  PlaceOutlined as PlaceOutlinedIcon,
  DirectionsWalk as DirectionsWalkIcon,
  Train as TrainIcon,
  LocalParking as LocalParkingIcon,
  RestaurantOutlined as RestaurantOutlinedIcon,
  AccessibleOutlined as AccessibleOutlinedIcon,
  LocationOn as LocationOnIcon,
  CalendarTodayOutlined as CalendarTodayOutlinedIcon,
  AccessTimeOutlined as AccessTimeOutlinedIcon,
  TranslateOutlined as TranslateOutlinedIcon,
  TheaterComedy as TheaterComedyIcon,
  Groups2Outlined as Groups2OutlinedIcon,
  NoAccounts as NoAccountsIcon,
  Directions as DirectionsIcon,
  DirectionsCarOutlined as DirectionsCarOutlinedIcon,
  LocationOnOutlined as LocationOnOutlinedIcon,
  ConfirmationNumberOutlined as ConfirmationNumberOutlinedIcon,
  FavoriteBorder as FavoriteBorderIcon,
} from "@mui/icons-material";

import {
  ShieldCheck,
  ScanLine,
  BriefcaseBusiness,
  DoorOpen,
  Cctv,
  Flame,
  Cross,
  Stethoscope,
  Ambulance,
  Siren,
  Camera,
  ShieldAlert,
  Shield,
  Lock,
  KeyRound,
  TriangleAlert,
  BadgeCheck,
  Radio,
  Bell,
  UserCheck,
  TrafficCone,
  LifeBuoy,
  PhoneCall,
  MapPinned,
  Eye,
  Megaphone,
  ClipboardCheck,
  HeartPulse,
  ChevronDown,
  ChevronUp,
  Info,
  UserRound,
  Ban,
  Clock,
  Ticket,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Star,
} from "lucide-react";

export {
  PlaceOutlinedIcon,
  DirectionsWalkIcon,
  TrainIcon,
  LocalParkingIcon,
  RestaurantOutlinedIcon,
  AccessibleOutlinedIcon,
  LocationOnIcon,
  CalendarTodayOutlinedIcon,
  AccessTimeOutlinedIcon,
  TranslateOutlinedIcon,
  TheaterComedyIcon,
  Groups2OutlinedIcon,
  NoAccountsIcon,
  DirectionsIcon,
  DirectionsCarOutlinedIcon,
  LocationOnOutlinedIcon,
  ConfirmationNumberOutlinedIcon,
  FavoriteBorderIcon,
  ShieldCheck,
  ScanLine,
  BriefcaseBusiness,
  DoorOpen,
  Cctv,
  Flame,
  Cross,
  Stethoscope,
  Ambulance,
  Siren,
  Camera,
  ShieldAlert,
  Shield,
  Lock,
  KeyRound,
  TriangleAlert,
  BadgeCheck,
  Radio,
  Bell,
  UserCheck,
  TrafficCone,
  LifeBuoy,
  PhoneCall,
  MapPinned,
  Eye,
  Megaphone,
  ClipboardCheck,
  HeartPulse,
  ChevronDown,
  ChevronUp,
  Info,
  UserRound,
  Ban,
  Clock,
  Ticket,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Star,
};

const icons = {
  // Metal Detection
  "Metal Detector Screening": ScanLine,
  "Metal Detector": ScanLine,
  "Screening": ScanLine,

  // Bag Check
  "Bag Checking": BriefcaseBusiness,
  "Bag Check": BriefcaseBusiness,
  "Baggage": BriefcaseBusiness,

  // Emergency Exit
  "Emergency Exits": DoorOpen,
  "Emergency Exit": DoorOpen,
  "Exit": DoorOpen,

  // CCTV
  "CCTV Surveillance": Cctv,
  "CCTV": Cctv,
  "Surveillance": Camera,
  "Camera": Camera,

  // Fire
  "Fire Safety": Flame,
  "Fire": Flame,
  "Fire Exit": Flame,
  "Extinguisher": Flame,

  // Medical
  "First Aid Desk": Cross,
  "First Aid": Cross,
  "Medical": Stethoscope,
  "Medical Assistance": Stethoscope,
  "Medical Support": HeartPulse,
  "Ambulance": Ambulance,

  // Security
  "Security": ShieldCheck,
  "Security Personnel": ShieldCheck,
  "Guard": Shield,
  "Protection": Shield,

  // Lock
  "Access Control": Lock,
  "Lock": Lock,
  "Key": KeyRound,

  // Warning
  "Warning": TriangleAlert,
  "Hazard": TriangleAlert,
  "Danger": TriangleAlert,
  "Alert": ShieldAlert,

  // Verification
  "Verification": BadgeCheck,
  "ID Verification": BadgeCheck,
  "User Verification": UserCheck,

  // Communication
  "Radio": Radio,
  "Communication": Radio,
  "Announcement": Megaphone,
  "Help Desk": PhoneCall,
  "Support": PhoneCall,

  // Rescue
  "Rescue": LifeBuoy,
  "Evacuation": TrafficCone,

  // Misc
  "Monitoring": Eye,
  "Inspection": ClipboardCheck,
  "Location": MapPinned,
  "Safety": ShieldCheck,
};

export function getSafetyIcon(title) {
  return icons[title] || ShieldCheck;
}
