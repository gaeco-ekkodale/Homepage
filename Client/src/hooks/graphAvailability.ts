// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

/**
 * Whether the Instance app opens the graph of the use case: it lists it, or its list is not known
 * (not configured, or no answer) - then the Instance app decides itself when the graph is opened.
 *
 * @param inGraph The ids (lower case) the Instance app lists, or undefined when not known.
 */
export const opensInGraph = (
	inGraph: ReadonlySet<string> | undefined,
	useCaseId: string,
): boolean => !inGraph || inGraph.has(useCaseId.toLowerCase())

/** The ids of the first `max` use cases the Instance app opens: whose contents are read. */
export const idsToProbe = (
	useCases: ReadonlyArray<{ id: string }>,
	inGraph: ReadonlySet<string> | undefined,
	max: number,
): string[] =>
	useCases
		.filter(useCase => opensInGraph(inGraph, useCase.id))
		.slice(0, max)
		.map(useCase => useCase.id)
