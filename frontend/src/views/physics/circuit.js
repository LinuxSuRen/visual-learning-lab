export function calculateCircuit(voltage, groups) {
  const resistances = groups.map(group =>
    1 / group.reduce((sum, resistance) => sum + 1 / resistance, 0)
  )
  const totalResistance = resistances.reduce((sum, resistance) => sum + resistance, 0)
  const current = voltage / totalResistance
  return {
    totalResistance,
    current,
    power: voltage * current,
    groups: groups.map((group, index) => {
      const groupVoltage = current * resistances[index]
      return {
        resistance: resistances[index],
        voltage: groupVoltage,
        branches: group.map(resistance => ({
          current: groupVoltage / resistance,
          power: groupVoltage ** 2 / resistance,
        })),
      }
    }),
  }
}
