"use client";

import Image from "next/image";
import Link from "next/link";
import { footerData } from "@/common/constants/footer";

interface FooterProps {
  contactDetails?: {
    address: string;
    contact: string;
    email: string;
  };
  companyDetails?: {
    vat: string;
    bank: string;
    branch: string;
    accountNumber: string;
  };
  description?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
  };
}

export default function Footer({
  contactDetails = footerData.contactDetails,
  companyDetails = footerData.companyDetails,
  description = footerData.description,
  socialLinks = footerData.socialLinks,
}: FooterProps) {
  return (
    <footer className="bg-tertiary-3 text-white px-8 lg:px-16 py-12 full-width">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 text-base font-poppins">
          {/* Column 1 — Contact Details */}
          <div className="flex flex-col gap-3 min-w-0">
            <h4 className="font-semibold font-inter text-xl text-tertiary-5">
              Contact Details
            </h4>
            <ul className="space-y-1 text-tertiary-4 break-words">
              <li>{contactDetails.address}</li>
              <li>Contact: {contactDetails.contact}</li>
              <li>
                Email:{" "}
                <Link
                  href={`mailto:${contactDetails.email}`}
                  className="hover:text-[#C8A97E] transition-colors duration-150 break-all"
                >
                  {contactDetails.email}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 — Company Details */}
          <div className="flex flex-col gap-3 min-w-0">
            <h4 className="font-semibold font-inter text-xl text-tertiary-5">
              Company Details
            </h4>
            <ul className="space-y-1 text-tertiary-4 break-words">
              <li>VAT: {companyDetails.vat}</li>
              <li>Bank: {companyDetails.bank}</li>
              <li>{companyDetails.branch}</li>
              <li>Account Number: {companyDetails.accountNumber}</li>
            </ul>
          </div>

          {/* Column 3 — Description + Socials */}
          <div className="flex flex-col justify-between gap-6 max-[1024px]:col-span-2 min-w-0">
            <p className="text-tertiary-4 leading-relaxed break-words">
              {description}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.instagram && (
                <Link
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Image
                    src="/IconInsta.svg"
                    alt="Instagram"
                    width={38}
                    height={38}
                  />
                </Link>
              )}
              {socialLinks.facebook && (
                <Link
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Image
                    src="/IconFacebook.svg"
                    alt="Facebook"
                    width={38}
                    height={38}
                  />
                </Link>
              )}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
