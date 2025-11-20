import { LightningElement, track } from "lwc";
import createOrUpdateLead from "@salesforce/apex/LeadSmartInsertController.createOrUpdateLead";

import FIRSTNAME_FIELD from "@salesforce/schema/Lead.FirstName";
import LASTNAME_FIELD from "@salesforce/schema/Lead.LastName";
import COMPANY_FIELD from "@salesforce/schema/Lead.Company";
import EMAIL_FIELD from "@salesforce/schema/Lead.Email";
import PHONE_FIELD from "@salesforce/schema/Lead.Phone";
import LEADSOURCE_FIELD from "@salesforce/schema/Lead.LeadSource";
import STATUS_FIELD from "@salesforce/schema/Lead.Status";
import DESCRIPTION from "@salesforce/schema/Lead.Description";
import ADDRESS from "@salesforce/schema/Lead.Address";
import GENDER from "@salesforce/schema/Lead.HealthCloudGA__Gender__c";
import DOB from "@salesforce/schema/Lead.BirthDate";
import MED from "@salesforce/schema/Lead.Are_you_taking_any_medication_c__c";

export default class LeadForm extends LightningElement {
    successMessage = false;
    errorMessage = false;

    leadFields = [
        FIRSTNAME_FIELD,
        COMPANY_FIELD,
        LASTNAME_FIELD,
        PHONE_FIELD,
        GENDER,
        EMAIL_FIELD,
        DOB,
        LEADSOURCE_FIELD,
        ADDRESS,
        STATUS_FIELD,
        DESCRIPTION,
        MED
    ];
    handleSuccess() {
        this.successMessage = true;
        this.errorMessage = false
      window.location.href = 'https://healthcarecloudmetic.my.site.com/leadForm1';

    }
    handleError() {
        this.errorMessage = true;
        this.successMessage = false;
    }



          
}