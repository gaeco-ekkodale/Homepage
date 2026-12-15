// Copyright (c) 2025 Ekkodale GmbH. All rights reserved.
//
// This file is part of the gaeco platform system.
//
// Use of this file is governed by the terms of the license
// in LICENSE.md at the root of this repository.
// Unauthorized copying, modification, distribution, or use of this file,
// via any medium, is strictly prohibited except as expressly permitted
// under that license.

import { Link } from 'react-router-dom'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'

import UseCaseCard from './UseCaseCard'
import WelcomeView from './WelcomeView'
import { GraphSummary, UseCaseSummary } from '../api/probe'
import { opensInGraph } from '../hooks/graphAvailability'
import { StepId, StepStatus } from '../hooks/usePlatformReadiness'
import { manageUseCasesRoute, moduleRoutes } from '../config/env'

export type DashboardProps = {
	/** The use cases the user sees: all for an admin, otherwise those with rights of the user's groups. */
	useCases: UseCaseSummary[]
	/** The user administers the access rights and is offered to set up the missing ones. */
	isAdmin: boolean
	/** The ids (lower case) of the use cases with access rights; undefined while unknown. */
	useCasesWithRules: ReadonlySet<string> | undefined
	/** The ids (lower case) of the use cases the Instance app opens; undefined while unknown. */
	useCasesInGraph: ReadonlySet<string> | undefined
	graphSummaries: Record<string, GraphSummary>
	/** Which use cases the graph probe covers; the rest are shown without counts. */
	probedUseCaseIds: string[]
	/** The probed use cases whose counts are still being read. */
	pendingGraphSummaryIds: ReadonlySet<string>
	/** The use case list has not answered yet: placeholder cards instead of the empty page. */
	isUseCasesPending: boolean
	statuses: Record<StepId, StepStatus>
	isChecking: boolean
	refresh: () => void
	/** Brings the setup checklist back, which is otherwise gone once it is finished. */
	onShowChecklist: () => void
}

/** The rights page of the Access module with one use case chosen. */
const accessRouteFor = (useCaseId: string) =>
	`${moduleRoutes.access}?useCase=${encodeURIComponent(useCaseId)}`

/** The use case in the UseCases view of Platform Config, where its apps are assigned. */
const assignAppsRouteFor = (useCaseId: string) =>
	`${manageUseCasesRoute}&usecase=${encodeURIComponent(useCaseId)}`

/**
 * The everyday start page, shown once the setup is complete and acknowledged.
 *
 * Deliberately not a metrics page. Counting things the user already knows about would be
 * decoration; what earns the space is that every use case is a link straight into its own
 * graph, which the app menu cannot offer - it only knows modules, not content. An admin of
 * the access rights sees every use case and, where a use case has no rights yet, the way to
 * set them up; everyone else sees the use cases their groups have rights in. A use case the
 * Instance app does not open - not assigned to it, or without rights of the user's groups - stays
 * listed without the link into the graph, so it does not lead into a refusal.
 */
const Dashboard = ({
	useCases,
	isAdmin,
	useCasesWithRules,
	useCasesInGraph,
	graphSummaries,
	probedUseCaseIds,
	pendingGraphSummaryIds,
	isUseCasesPending,
	statuses,
	isChecking,
	refresh,
	onShowChecklist,
}: DashboardProps) => {
	// Without a single use case there is nothing to lead into, and the plain welcome page
	// is the honest answer. Reachable when the setup was completed and then torn down. Only
	// when the service said so: one that did not answer says nothing about the use cases.
	if (statuses.useCases.kind === 'open') return <WelcomeView />
	const useCasesProblem =
		statuses.useCases.kind === 'unreachable' || statuses.useCases.kind === 'unknown'
			? statuses.useCases.detail
			: null
	// The Access service decides who sees which use case. Without its answer every use case is
	// listed; the Instance service still refuses what the user may not read.
	const accessProblem =
		statuses.permissions.kind === 'unreachable' ? statuses.permissions.detail : null
	const hasNoUseCaseOfItsOwn =
		!isUseCasesPending &&
		!useCasesProblem &&
		useCases.length === 0 &&
		statuses.useCases.kind === 'done'
	const inGraphCount = useCases.filter(useCase => opensInGraph(useCasesInGraph, useCase.id)).length

	return (
		// Typography pinned and min-h-full for the same reasons as on the checklist page:
		// this renders inside the shell next to other micro-frontends, each shipping its own
		// CSS reset, and the shell's plugin container is what the full height resolves against.
		<div className='box-border min-h-full w-full bg-slate-50 font-sans text-base leading-normal text-slate-900 antialiased'>
			<div className='mx-auto max-w-4xl px-6 py-10'>
				<header className='flex flex-wrap items-start justify-between gap-4'>
					<div className='min-w-60 flex-1'>
						<h1 className='text-3xl leading-tight font-bold tracking-tight text-slate-900'>
							Welcome to gaeco
						</h1>
						<p className='mt-2 max-w-2xl text-sm text-slate-600'>
							Pick up where your data is, or choose an application from the menu in the top right.
						</p>
					</div>
					<div className='flex shrink-0 flex-wrap gap-2'>
						{isAdmin && (
							<Link
								to={moduleRoutes.platformConfig}
								title='Platform Config'
								aria-label='Platform Config'
								className='hover:text-primary inline-flex shrink-0 items-center rounded-md border border-slate-300 bg-white px-2.5 py-2 text-slate-700 transition hover:bg-slate-100'
							>
								<SettingsRoundedIcon fontSize='small' aria-hidden='true' />
							</Link>
						)}
						<button
							type='button'
							onClick={refresh}
							className='inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100'
						>
							<RefreshRoundedIcon
								fontSize='small'
								className={isChecking ? 'animate-spin' : undefined}
								aria-hidden='true'
							/>
							{isChecking ? 'Checking…' : 'Refresh'}
						</button>
					</div>
				</header>

				{/* ---- UseCases: the actual entry points ----------------------------- */}
				<section className='mt-8'>
					<div className='flex flex-wrap items-center justify-between gap-3'>
						<h2 className='text-sm font-semibold tracking-wide text-slate-700 uppercase'>
							Your UseCases
						</h2>
						{isAdmin && (
							<Link
								to={manageUseCasesRoute}
								className='inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-500 underline hover:text-slate-800'
							>
								<AddRoundedIcon fontSize='inherit' aria-hidden='true' />
								Manage UseCases
							</Link>
						)}
					</div>

					<ul className='mt-3 flex list-none flex-wrap gap-4'>
						{isUseCasesPending &&
							[0, 1].map(placeholder => (
								<li
									key={placeholder}
									aria-hidden='true'
									className='flex h-36 min-w-72 flex-1 animate-pulse flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm'
								>
									<div className='h-4 w-1/2 rounded bg-slate-200' />
									<div className='h-3 w-3/4 rounded bg-slate-100' />
									<div className='h-3 w-1/3 rounded bg-slate-100' />
								</li>
							))}
						{useCases.map(useCase => {
							const inGraph = opensInGraph(useCasesInGraph, useCase.id)
							const hasNoRules =
								isAdmin && !!useCasesWithRules && !useCasesWithRules.has(useCase.id.toLowerCase())
							return (
								<UseCaseCard
									key={useCase.id}
									useCase={useCase}
									summary={graphSummaries[useCase.id]}
									// Only the probed use cases are ever loading. For the others the
									// counts are not coming at all, and the card must say so instead
									// of spinning forever.
									isPending={pendingGraphSummaryIds.has(useCase.id)}
									instanceRoute={inGraph ? moduleRoutes.instance : undefined}
									setUpAccessRoute={hasNoRules ? accessRouteFor(useCase.id) : undefined}
									// Without rights the Instance app lists no use case; the rights come first.
									assignAppsRoute={
										!inGraph && isAdmin && !hasNoRules ? assignAppsRouteFor(useCase.id) : undefined
									}
								/>
							)
						})}
					</ul>

					{hasNoUseCaseOfItsOwn && (
						<p className='mt-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600'>
							None of your user groups has access rights in a UseCase yet. Ask an administrator to
							grant them.
						</p>
					)}

					{accessProblem && (
						<p
							role='alert'
							className='mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800'
						>
							{accessProblem}. Every UseCase is listed, also those you may not have access to.
						</p>
					)}

					{useCasesProblem && (
						<p
							role='alert'
							className='mt-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700'
						>
							{useCasesProblem}. Refresh to try again.
						</p>
					)}

					{inGraphCount > probedUseCaseIds.length && (
						<p className='mt-3 text-xs text-slate-500'>
							Contents are read for the first {probedUseCaseIds.length} UseCases only — each one
							costs a separate request. Open a UseCase to see everything it holds.
						</p>
					)}
				</section>

				{/* Kept quiet and out of the way: needed rarely, and never by someone who just
				    wants to get to their data. */}
				<p className='mt-8 text-xs text-slate-500'>
					<button
						type='button'
						onClick={onShowChecklist}
						className='inline-flex items-center gap-1 underline transition hover:text-slate-800'
					>
						<ChecklistRoundedIcon fontSize='inherit' aria-hidden='true' />
						Show the setup checklist
					</button>
				</p>
			</div>
		</div>
	)
}

export default Dashboard
