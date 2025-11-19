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
    @track successMessage = false;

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

    async handleSubmit(event) {
        event.preventDefault(); // stop default form submit

        const fields = {};
        this.template.querySelectorAll("lightning-input-field").forEach((f) => {
            fields[f.fieldName] = f.value;
        });

        try {
            const leadId = await createOrUpdateLead({ leadInput: fields });
            this.successMessage = true;

            console.log("Lead processed: " + leadId);

            // Optional redirect
            // window.location.href = "https://www.google.com";
        } catch (error) {
            console.error(error);
        }
    }
}