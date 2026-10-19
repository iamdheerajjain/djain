import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { experience } from '@/data/experience'
import { Award, MapPin } from 'lucide-react'

export function ExperienceTable() {
  return (
    <div className="border-border w-full overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-32 whitespace-normal md:w-36">Period</TableHead>
            <TableHead className="w-64 whitespace-normal md:w-72">
              Role &amp; Organization
            </TableHead>
            <TableHead className="whitespace-normal">Key Contributions</TableHead>
            <TableHead className="hidden w-44 whitespace-normal md:table-cell md:w-48">
              Technologies
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {experience.map((item) => (
            <TableRow key={item.id} className="align-top [&>td]:align-top">
              {/* Period */}
              <TableCell className="text-muted-foreground align-top text-xs font-medium whitespace-normal md:text-sm">
                {item.period}
              </TableCell>

              {/* Role & Organization */}
              <TableCell className="align-top whitespace-normal">
                <div className="flex flex-col gap-2">
                  <div>
                    <h3 className="text-foreground text-sm font-semibold tracking-tight md:text-base">
                      {item.role}
                    </h3>
                    <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-1 text-xs font-normal">
                      <span className="text-foreground font-medium">{item.company}</span>
                      {item.client ? (
                        <>
                          <span className="text-muted-foreground/60">·</span>
                          <span>
                            Client:{' '}
                            <span className="text-foreground font-medium">{item.client}</span>
                          </span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-normal">
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>

                  {item.recognition ? (
                    <div className="border-primary/25 bg-primary/5 dark:bg-primary/10 mt-1 flex items-start gap-2 rounded-lg border p-2 text-xs font-normal">
                      <Award className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-primary leading-tight font-semibold">
                          Accolade Award
                        </span>
                        <span className="text-muted-foreground text-[11px] leading-tight">
                          For outstanding ownership &amp; delivery excellence
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {/* Mobile-only technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-2 md:hidden">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs font-medium">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TableCell>

              {/* Key Contributions */}
              <TableCell className="align-top whitespace-normal">
                <ul className="text-foreground flex list-disc flex-col gap-2 pl-4 text-sm leading-relaxed font-normal whitespace-normal">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="break-words whitespace-normal">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </TableCell>

              {/* Technologies Desktop */}
              <TableCell className="hidden align-top whitespace-normal md:table-cell">
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs font-medium">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
