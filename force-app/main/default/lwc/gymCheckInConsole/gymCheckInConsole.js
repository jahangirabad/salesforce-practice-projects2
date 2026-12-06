import { LightningElement, wire} from 'lwc';
import getMemberTypeOptions from '@salesforce/apex/GymCheckInController.getMemberTypeOptions';
export default class GymCheckInConsole extends LightningElement {
    memberTypeOptions = [];
    selectedMemberType='';

    @wire(getMemberTypeOptions)
    wiredMemberTypes({error, data}) {
        if (error) {
            console.error(error);
        } else if (data) {
            this.memberTypeOptions = data.map(option => ({
                label: option, 
                value: option
            }));
        }
    }


    handleMemberTypeChange(event){
            this.selectedMemberType = event.detail.value;
    }
}