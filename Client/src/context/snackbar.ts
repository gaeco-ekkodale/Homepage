// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { notify } from '../features/progress/progressBoard'

/**
 * Shows a message as a notice in the progress snackbar. Success and info close after 4 s, a
 * warning after 8 s, an error stays until it is closed.
 */
export type SnackbarContextType = (
	message: string,
	severity?: 'info' | 'success' | 'warning' | 'error',
) => void

/** Shows the message in the snackbar of this app, when the host passes no `showSnackbar`. */
export const showSnackbar: SnackbarContextType = (message, severity = 'info') =>
	void notify({ severity, title: message })
