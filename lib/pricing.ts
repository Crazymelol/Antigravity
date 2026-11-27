export type PrintMaterial = 'PLA' | 'PETG' | 'ABS' | 'TPU';

export const MATERIALS: Record<PrintMaterial, { name: string; costPerGram: number; density: number; description: string; color: string }> = {
    PLA: { name: 'PLA+', costPerGram: 0.025, density: 1.24, description: 'Ανθεκτικό, τέλειο για collectibles', color: '#2B6FA0' },
    PETG: { name: 'PETG', costPerGram: 0.035, density: 1.27, description: 'Γυαλιστερό, ανθεκτικό στη θερμότητα', color: '#16a34a' },
    ABS: { name: 'ABS', costPerGram: 0.032, density: 1.04, description: 'Σκληρό, κατάλληλο για εξωτερική χρήση', color: '#9333ea' },
    TPU: { name: 'TPU', costPerGram: 0.05, density: 1.21, description: 'Εύκαμπτο, μαλακό αφή', color: '#F47D35' },
};

interface CostParams {
    material: PrintMaterial;
    grams: number;
    printHours: number;
    setupFee?: number;
    electricityRate?: number;
    margin?: number;
}

export function calculatePrintPrice(params: CostParams) {
    const {
        material,
        grams,
        printHours,
        setupFee = 1.0,
        electricityRate = 0.20,
        margin = 2.0
    } = params;

    const materialCost = grams * MATERIALS[material].costPerGram;
    const machineCost = printHours * electricityRate;
    const productionCost = materialCost + machineCost;
    const retailPrice = (productionCost * margin) + setupFee;

    return {
        breakdown: {
            materialCost,
            machineCost,
            productionCost,
            setupFee
        },
        total: parseFloat(retailPrice.toFixed(2))
    };
}
