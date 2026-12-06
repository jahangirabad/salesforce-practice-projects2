public with sharing class GymCheckInController {
    
    @AuraEnabled(cacheable=true)
    public static List<string> getMemberTypeOptions(){
        try {
            List<String> memberTypes = new List<String>();
            memberTypes.add('Regular');
            memberTypes.add('Premium');
            memberTypes.add('Guest');
            return memberTypes;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}