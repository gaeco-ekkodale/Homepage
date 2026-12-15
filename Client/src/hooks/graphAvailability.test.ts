// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { idsToProbe, opensInGraph } from './graphAvailability.ts'

const ENERGY = 'AAAAAAAA-0000-0000-0000-000000000001'
const MAINTENANCE = 'aaaaaaaa-0000-0000-0000-000000000002'
const SPACE = 'aaaaaaaa-0000-0000-0000-000000000003'

test('a use case the Instance app lists opens in the graph, in any spelling of its id', () => {
	const inGraph = new Set([ENERGY.toLowerCase()])

	assert.equal(opensInGraph(inGraph, ENERGY), true)
	assert.equal(opensInGraph(inGraph, MAINTENANCE), false)
})

test('without the list of the Instance app every use case opens, the Instance app decides', () => {
	assert.equal(opensInGraph(undefined, MAINTENANCE), true)
})

test('the contents are read only of use cases the graph opens, up to the cap', () => {
	const useCases = [{ id: ENERGY }, { id: MAINTENANCE }, { id: SPACE }]

	assert.deepEqual(idsToProbe(useCases, new Set([ENERGY.toLowerCase(), SPACE]), 5), [ENERGY, SPACE])
	assert.deepEqual(idsToProbe(useCases, new Set([ENERGY.toLowerCase(), SPACE]), 1), [ENERGY])
	assert.deepEqual(idsToProbe(useCases, undefined, 2), [ENERGY, MAINTENANCE])
})
