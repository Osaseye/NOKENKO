export function systemsToMuscles(systems: any) {
    if (!systems) return [];
    // Convert twin systems to body highlighter format
    const muscles: Array<{ name: string; value?: number; reason?: string; color?: string }> = [];
    if (systems.cardiovascular?.status === 'abnormal') muscles.push({ name: 'heart', reason: 'cardiovascular' });
    if (systems.respiratory?.status === 'abnormal') muscles.push({ name: 'lungs', reason: 'respiratory' });
    // ... basic mapping
    return muscles;
}
