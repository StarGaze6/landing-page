export type NavLink = {
  label: string;
  href: string;
};

export type Promise = {
  title: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Specialization = {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
};

export type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export type VisionMissionGoal = {
  heading: string;
  width: string;
  text: string;
};
