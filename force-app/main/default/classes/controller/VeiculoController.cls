public with sharing class VeiculoController {
    
    @AuraEnabled
    public static VeiculoService.VeiculoResponse salvarVeiculoController(Veiculo__c veiculo){

        return VeiculoService.salvarVeiculo(veiculo);    
    }
    @AuraEnabled(cacheable=true)
    public static List<Veiculo__c> buscarVeiculosController(){
        return VeiculoService.buscarTodosVeiculos();
    }
    @AuraEnabled(cacheable=true)
    public static Veiculo__c exibirDetalhesController(String id){
        return VeiculoService.exibirDetalhes(id);
    }
    @AuraEnabled
    public static String atualizarVeiculoController(Veiculo__c veicAtualizado){
        return VeiculoService.atualizarVeiculo(veicAtualizado);
    }
}