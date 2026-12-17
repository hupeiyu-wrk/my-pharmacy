# Independent TMU v25 preview integration

Source: https://github.com/mypharmacytmu/my-pharmacy/commit/8cd22475d65313314a99e1c96145f832c870c0a5

This preview imports TMU v25 operation screens, case-bank and simulation modules, and static demonstration publications. It preserves the existing seven 2026 teaching manifests, their images and TFDA classifications, and adds the upstream TEST66 entry without replacing any existing code. Product identity (catalog duplicate check) distinguishes brand; clinical identity (case scoring) remains generic name, strength and dosage form as in upstream. 

The deployment workflow remains limited to the fork's preview/otc-2026 branch and is manually dispatched. No production Google configuration, Sheets/Drive IDs, credentials or production deployment workflows are copied. The static demonstration teacher assessment code is DEMO31; it is not a clinically reviewed assessment. The 76 teaching products are not automatically annotated with clinical indication, safety or case-score mapping data. Real case assessment requires reviewed mappings and approved cases. 
