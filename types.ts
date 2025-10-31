
export enum Page {
  Home = 'Home',
  AboutUs = 'About Us',
  Academics = 'Academics',
  Admissions = 'Admissions',
  Facilities = 'Facilities',
  Students = 'Students',
  Parents = 'Parents',
  Activities = 'Activities & Events',
  Faculty = 'Faculty',
  News = 'News & Media',
  Contact = 'Contact Us'
}

export interface NavItem {
  label: Page;
  subItems?: { label: Page }[];
}
