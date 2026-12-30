import { Building2, Calculator, FileText, UsersRound } from 'lucide-react'

export const contact = {
  mobile: '079 493 8602',
  office: '016 454 0857',
  email: 'info@pdwaccountants.co.za',
  address: '231 General Hertzog Street, Three Rivers',
}

export function phoneNumber(number: string) {
  return '+27' + number.slice(1).replaceAll(' ', '')
}

export const whatsapp = 'https://wa.me/' + phoneNumber(contact.mobile).slice(1)

export const services = [
  {
    title: 'Accounting',
    icon: Calculator,
    summary: 'Monthly bookkeeping, financial statements and cash flow planning.',
    detail: 'We organise your records and show you how income, expenses and outstanding payments affect the cash available to your business.',
    includes: [
      'Monthly bookkeeping and account management',
      'Management accounts and financial statements',
      'Budgets and cash flow forecasts',
    ],
  },
  {
    title: 'Tax & VAT',
    icon: FileText,
    summary: 'Personal and business tax returns, VAT and tax administration.',
    detail: 'Whether you’re filing a personal return or managing VAT for a business, we can review your records and help prepare your submissions.',
    includes: [
      'Individual income tax returns',
      'Company tax returns',
      'VAT calculations and submissions',
    ],
  },
  {
    title: 'Payroll',
    icon: UsersRound,
    summary: 'Payroll processing, IRP5 reconciliations and employer returns.',
    detail: 'We help employers keep pay records up to date, reconcile payroll figures and prepare returns.',
    includes: [
      'Payroll processing and IRP5 reconciliation',
      'UIF, WCA and SDL administration',
      'COIDA and RMA returns',
    ],
  },
  {
    title: 'Company services',
    icon: Building2,
    summary: 'Company registrations and share certificates for business owners.',
    detail: 'Starting a company or updating your shareholder records? We’ll walk you through the information we need and prepare the paperwork with you.',
    includes: ['Company registrations', 'Share certificates'],
  },
]

export type Service = (typeof services)[number]

export const faqs = [
  {
    question: 'Do you work with individuals as well as businesses?',
    answer: 'Yes. We help individuals with personal tax and support business owners with everything from company registration to monthly bookkeeping, payroll and annual financial statements.',
  },
  {
    question: 'What should I bring to my first consultation?',
    answer: 'Start with the questions you’d like to discuss. If you have a letter from SARS or a specific deadline, mention it when requesting a meeting. We’ll let you know which documents to bring and how to share them.',
  },
  {
    question: 'Can you help me catch up on my bookkeeping?',
    answer: 'Tell us when your books were last up to date and how you currently record sales and expenses. We can then work out what’s missing and discuss a plan to bring your accounts up to date.',
  },
  {
    question: 'How do I get a quote?',
    answer: 'Contact us with a short description of the work you need and whether it’s a once-off request or ongoing support. For a business, an estimate of monthly transactions or the number of employees is helpful.',
  },
]
