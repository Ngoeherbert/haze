import { HugeiconsIcon } from "@hugeicons/react";

import ArrowDownIcon from "@hugeicons/core-free-icons/ArrowDown01Icon";
import ChevronRightIcon from "@hugeicons/core-free-icons/ArrowRight02Icon";
import AwardIcon from "@hugeicons/core-free-icons/Award01Icon";
import BagIcon from "@hugeicons/core-free-icons/ShoppingBag02Icon";
import BellIcon from "@hugeicons/core-free-icons/BellIcon";
import BadgeIcon from "@hugeicons/core-free-icons/BadgeIcon";
import CalendarIcon from "@hugeicons/core-free-icons/Calendar01Icon";
import CartIcon from "@hugeicons/core-free-icons/ShoppingBag01Icon";
import CheckIcon from "@hugeicons/core-free-icons/CheckIcon";
import CloseIcon from "@hugeicons/core-free-icons/CrossIcon";
import CopyIcon from "@hugeicons/core-free-icons/CopyIcon";
import DeliveryTruckIcon from "@hugeicons/core-free-icons/DeliveryTruck01Icon";
import DownloadIcon from "@hugeicons/core-free-icons/Download01Icon";
import EditIcon from "@hugeicons/core-free-icons/PenLineIcon";
import EnvelopeIcon from "@hugeicons/core-free-icons/AiMailIcon";
import ExternalLinkIcon from "@hugeicons/core-free-icons/ExternalLinkIcon";
import GiftIcon from "@hugeicons/core-free-icons/GiftIcon";
import GridIcon from "@hugeicons/core-free-icons/LayoutGridIcon";
import HeartIcon from "@hugeicons/core-free-icons/HeartIcon";
import HomeIcon from "@hugeicons/core-free-icons/Home01Icon";
import InfoIcon from "@hugeicons/core-free-icons/InfoIcon";
import KeyIcon from "@hugeicons/core-free-icons/BitcoinKeyIcon";
import LayoutIcon from "@hugeicons/core-free-icons/LayoutGridIcon";
import LockIcon from "@hugeicons/core-free-icons/AiLockIcon";
import LogoutIcon from "@hugeicons/core-free-icons/LogOutIcon";
import MailIcon from "@hugeicons/core-free-icons/AiMail01Icon";
import MenuIcon from "@hugeicons/core-free-icons/MenuIcon";
import MinusIcon from "@hugeicons/core-free-icons/MinusIcon";
import PlusIcon from "@hugeicons/core-free-icons/PlusIcon";
import PrinterIcon from "@hugeicons/core-free-icons/PrinterIcon";
import RefreshIcon from "@hugeicons/core-free-icons/RefreshIcon";
import SearchIcon from "@hugeicons/core-free-icons/AiSearchIcon";
import SettingsIcon from "@hugeicons/core-free-icons/Settings01Icon";
import ShareIcon from "@hugeicons/core-free-icons/Share01Icon";
import StarFillIcon from "@hugeicons/core-free-icons/StarIcon";
import StarIcon from "@hugeicons/core-free-icons/StarOffIcon";
import TagIcon from "@hugeicons/core-free-icons/Tag01Icon";
import TrashIcon from "@hugeicons/core-free-icons/Delete01Icon";
import UserIcon from "@hugeicons/core-free-icons/AiUserIcon";
import ViewIcon from "@hugeicons/core-free-icons/EyeIcon";

const iconMap = {
  "arrow-down": ArrowDownIcon,
  "arrow-right": ChevronRightIcon,
  award: AwardIcon,
  bag: BagIcon,
  bell: BellIcon,
  calendar: CalendarIcon,
  cart: CartIcon,
  check: CheckIcon,
  close: CloseIcon,
  copy: CopyIcon,
  delivery: DeliveryTruckIcon,
  download: DownloadIcon,
  edit: EditIcon,
  envelope: EnvelopeIcon,
  "external-link": ExternalLinkIcon,
  gift: GiftIcon,
  grid: GridIcon,
  heart: HeartIcon,
  "heart-fill": StarFillIcon,
  home: HomeIcon,
  info: InfoIcon,
  key: KeyIcon,
  layout: LayoutIcon,
  lock: LockIcon,
  logout: LogoutIcon,
  mail: MailIcon,
  menu: MenuIcon,
  minus: MinusIcon,
  plus: PlusIcon,
  print: PrinterIcon,
  refresh: RefreshIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  share: ShareIcon,
  shield: BadgeIcon,
  star: StarIcon,
  "star-fill": StarFillIcon,
  tag: TagIcon,
  trash: TrashIcon,
  user: UserIcon,
  view: ViewIcon,
};

const Icon = ({ name, size = 24, className = "", color, ...props }) => {
  const IconData = iconMap[name];
  if (!IconData) return null;
  return (
    <HugeiconsIcon
      icon={IconData}
      size={size}
      className={className}
      color={color}
      {...props}
    />
  );
};

export default Icon;
