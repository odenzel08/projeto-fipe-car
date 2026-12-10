import { api } from 'lwc';
import LightningModal from 'lightning/modal';

export default class VeiculosDetailModal extends LightningModal {

    @api infoList;
    //Objeto com os campos alterados (passar o id tambem)
    camposAlterados = {};
    
    handleCampoAlterado(event){
        const campo = event.target.fieldName;
        const valor = event.target.value;

        console.log('Campo:', campo);
        console.log('Valor:', valor);

        this.camposAlterados = {
            ...this.camposAlterados,
            [campo]: valor
        };
        
    }

    atualizarRegistro(){
        this.camposAlterados = {
            ...this.camposAlterados,
            Id: this.infoList.Id
        };
        console.log(JSON.stringify(this.camposAlterados));
        // this.dispatchEvent(
        //     new CustomEvent('camposalterados', {
        //         detail: this.camposAlterados
        //     })
        // );
        this.close(this.camposAlterados);
    }
}
