export function traceTelescopeRay(objectiveFocalLength, eyepieceFocalLength, angleDegrees, height) {
  const incomingSlope = Math.tan(angleDegrees * Math.PI / 180)
  const slopeAfterObjective = incomingSlope - height / objectiveFocalLength
  const focalHeight = height + slopeAfterObjective * objectiveFocalLength
  const eyepieceHeight = height + slopeAfterObjective * (objectiveFocalLength + eyepieceFocalLength)
  const outgoingSlope = slopeAfterObjective - eyepieceHeight / eyepieceFocalLength
  return { incomingSlope, slopeAfterObjective, focalHeight, eyepieceHeight, outgoingSlope }
}
