public  class LeadSmartInsertController {

    @AuraEnabled
    public static Id createOrUpdateLead(Lead leadInput) {

        if (String.isBlank(leadInput.Email)) {
            throw new AuraHandledException('Email is required.');
        }

        // Search for existing lead
        Lead existingLead = [
            SELECT Id, FirstName, LastName, Company, Phone, LeadSource, Status,
                   Description, BirthDate, HealthCloudGA__Gender__c,
                   Are_you_taking_any_medication_c__c, Address
            FROM Lead
            WHERE Email = :leadInput.Email
            LIMIT 1
        ];

        if (existingLead != null) {
            // Update existing lead
            existingLead.FirstName  = leadInput.FirstName;
            existingLead.LastName   = leadInput.LastName;
            existingLead.Company    = leadInput.Company;
            existingLead.Phone      = leadInput.Phone;
            existingLead.HealthCloudGA__Gender__c = leadInput.HealthCloudGA__Gender__c;
            existingLead.Status     = leadInput.Status;
            existingLead.Description = leadInput.Description;
            existingLead.BirthDate   = leadInput.BirthDate;
            existingLead.Are_you_taking_any_medication_c__c = leadInput.Are_you_taking_any_medication_c__c;

            update existingLead;
            return existingLead.Id;
        } 
        else {
            // Insert a new Lead
            insert leadInput;
            return leadInput.Id;
        }
    }
}