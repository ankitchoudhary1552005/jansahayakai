package com.jansahayak.config;

import com.jansahayak.entity.Grievance;
import com.jansahayak.entity.Scheme;
import com.jansahayak.entity.User;
import com.jansahayak.repository.GrievanceRepository;
import com.jansahayak.repository.SchemeRepository;
import com.jansahayak.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SchemeRepository schemeRepository;

    @Autowired
    private GrievanceRepository grievanceRepository;

    @Override
    public void run(String... args) throws Exception {
        // 1. Seed Demo Users
        if (userRepository.count() == 0) {
            userRepository.save(new User(
                "usr_citizen_1", "Priya Sharma", "citizen@jansahayak.in", "9876543210",
                "password123", "Citizen", 21, "Female", "Student", "Low", "OBC", "Uttar Pradesh", "Lucknow"
            ));

            userRepository.save(new User(
                "usr_officer_1", "Rajesh Kumar (Nodal Officer)", "officer@jansahayak.in", "9876543211",
                "password123", "Officer", 42, "Male", "Government Official", "Medium", "General", "Uttar Pradesh", "Lucknow"
            ));

            userRepository.save(new User(
                "usr_admin_1", "System Administrator", "admin@jansahayak.in", "9876543212",
                "password123", "Admin", 35, "Male", "Administrator", "High", "General", "Delhi", "New Delhi"
            ));
        }

        // 2. Seed Government Schemes (Jan Aadhaar & National Welfare Schemes)
        if (schemeRepository.count() == 0) {
            schemeRepository.save(new Scheme(
                "sch_1", "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)", "Agriculture", "Farmers", 18, 100, "All",
                List.of("Farmer", "Agriculture Worker", "Self-Employed"), "Low", List.of("General", "OBC", "SC", "ST"), "All",
                "₹6,000 / year (in 3 equal installments)",
                "Financial support to small and marginal farmer families across India for buying agricultural inputs and household needs.",
                "Eligible for landholding farmer families with total cultivable land up to 2 hectares.",
                List.of("Aadhaar Card", "Jan Aadhaar Card", "Land Holding Documents", "Bank Passbook"),
                "https://pmkisan.gov.in", "Sprout"
            ));

            schemeRepository.save(new Scheme(
                "sch_2", "National Scholarship Portal (Post-Matric & Merit Scholarship)", "Education", "Students", 14, 30, "All",
                List.of("Student"), "Low", List.of("SC", "ST", "OBC", "Minority", "EWS"), "All",
                "Up to ₹25,000 / year + Tuition Fee waiver",
                "Financial assistance to meritorious students belonging to economically weaker sections to pursue higher education.",
                "Students studying in Class 11th, 12th, Undergraduation, or Postgraduation with family annual income less than ₹2.5 Lakhs.",
                List.of("Income Certificate", "Caste Certificate", "Mark sheets", "Jan Aadhaar Card", "College Bonafide"),
                "https://scholarships.gov.in", "GraduationCap"
            ));

            schemeRepository.save(new Scheme(
                "sch_3", "Ayushman Bharat - PM Jan Arogya & Mukhyamantri Swasthya Bima", "Healthcare", "All Citizens", 0, 120, "All",
                List.of("Any"), "Low", List.of("All"), "All",
                "Health cover of ₹5,000,000 to ₹10,000,000 per family per year",
                "World's largest health assurance scheme providing cashless hospitalisation cover for secondary and tertiary care.",
                "Automatically covers households identified under SECC 2011 data, Jan Aadhaar cardholders, NFSA ration card holders.",
                List.of("Jan Aadhaar Card", "Aadhaar Card", "Ration Card", "Mobile Number"),
                "https://pmjay.gov.in", "HeartPulse"
            ));

            schemeRepository.save(new Scheme(
                "sch_4", "Sukanya Samriddhi Yojana (SSY)", "Women & Child", "Girl Child / Parents", 0, 10, "Female",
                List.of("Student", "Dependent"), "All", List.of("All"), "All",
                "High Tax-free Interest Rate (8.2% p.a.) + Tax Exemption u/s 80C",
                "Government backed savings scheme targeted at parents of girl children to build a fund for future education and marriage expenses.",
                "Can be opened in the name of a girl child from her birth till she attains the age of 10 years.",
                List.of("Girl Child Birth Certificate", "Parent Jan Aadhaar / Aadhaar", "Address Proof"),
                "https://www.indiapost.gov.in", "Baby"
            ));

            schemeRepository.save(new Scheme(
                "sch_5", "Pradhan Mantri Awas Yojana (PMAY Housing)", "Housing", "Homeless & EWS Families", 18, 80, "All",
                List.of("Any"), "Low", List.of("All"), "All",
                "Subsidy up to ₹2.67 Lakhs / Financial Assistance for House Construction",
                "Housing for All mission providing financial assistance to eligible families for constructing pucca houses with basic amenities.",
                "Families not owning a pucca house anywhere in India and belonging to Economically Weaker Section (EWS) or Low Income Group (LIG).",
                List.of("Jan Aadhaar Card", "Aadhaar Card", "Income Certificate", "Bank Account Details"),
                "https://pmaymis.gov.in", "Home"
            ));

            schemeRepository.save(new Scheme(
                "sch_6", "Pradhan Mantri Mudra Yojana (PMMY)", "Business & Entrepreneurship", "Small Business Owners", 18, 65, "All",
                List.of("Self-Employed", "Business", "Artisan", "Trader"), "All", List.of("All"), "All",
                "Collateral-free Loans up to ₹10 Lakhs (Shishu, Kishore, Tarun categories)",
                "Provides loans to non-corporate, non-farm small/micro enterprises to establish or expand business activities.",
                "Any Indian citizen having a non-farm business plan for income-generating activities such as manufacturing, processing, trading.",
                List.of("Business Plan", "Jan Aadhaar Card", "KYC Documents", "Bank Statements"),
                "https://www.mudra.org.in", "Briefcase"
            ));

            schemeRepository.save(new Scheme(
                "sch_11", "Social Security Pension Scheme (Jan Suraksha Old Age Pension)", "Social Security & Pension", "Senior Citizens", 55, 120, "All",
                List.of("Unemployed", "Retired", "Farmer", "Laborer"), "Low", List.of("All"), "All",
                "Monthly pension ₹1,000 to ₹1,500 / month transferred via DBT",
                "Guaranteed monthly social security pension to destitute elderly citizens for dignified livelihood and medical support.",
                "Women aged 55+ and Men aged 60+ belonging to BPL or low-income category with annual income less than ₹48,000.",
                List.of("Jan Aadhaar Card", "Age Proof Certificate", "Income Certificate", "Bank Passbook"),
                "https://nsap.nic.in", "Shield"
            ));

            schemeRepository.save(new Scheme(
                "sch_13", "PM Surya Ghar: Muft Bijli Yojana (Roof-top Solar Subsidy)", "Renewable Energy & Housing", "Homeowners", 18, 80, "All",
                List.of("Any"), "All", List.of("All"), "All",
                "300 units Free Electricity / Month + Subsidy up to ₹78,000 for Solar Installation",
                "National rooftop solar scheme providing free electricity up to 300 units per month and direct capital subsidy to households.",
                "Residential households having electricity connection and suitable rooftop space for solar panel installation.",
                List.of("Electricity Bill", "Jan Aadhaar Card", "Roof Ownership Proof", "Bank Account"),
                "https://pmsuryaghar.gov.in", "Sun"
            ));
        }

        // 3. Seed Sample Grievances
        if (grievanceRepository.count() == 0) {
            Grievance g1 = new Grievance(
                "GRV-2026-8941", "usr_citizen_1", "Priya Sharma", "citizen@jansahayak.in", "9876543210",
                "Scholarship & Education", "National Scholarship Portal", "Post-Matric Scholarship Disbursement Delay",
                "Applied for Post-Matric OBC Scholarship in September 2025. Verification completed by college node, but status still shows pending at district treasury level.",
                "Lucknow", "Uttar Pradesh", "Under Review"
            );
            g1.setOfficerResponse("Grievance received. Treasury officer has been notified. Verification under process.");
            g1.setOfficerUpdatedBy("Rajesh Kumar (Nodal Officer)");
            grievanceRepository.save(g1);
        }

        System.out.println("=================================================");
        System.out.println(" Jan Sahayak AI Spring Boot Database Initialized!");
        System.out.println(" H2 Console: http://localhost:8080/h2-console");
        System.out.println("=================================================");
    }
}
