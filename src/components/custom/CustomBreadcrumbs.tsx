import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {Link} from "react-router";

interface Breadcrumbs {
  to: string,
  label: string
}

interface CustomBreadcrumbsProps {
  currentPage: string,
  breadcrumbs?: Breadcrumbs[]
}

export const CustomBreadcrumbs = ({currentPage, breadcrumbs = []}: CustomBreadcrumbsProps) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink>
            <Link to="/">Inicio</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumbs.map((crumbs) => (
          <div key={crumbs.label} className="flex items-center">
            <BreadcrumbItem>
              <BreadcrumbSeparator/>
              <BreadcrumbLink>
                <Link to={crumbs.to}>{crumbs.label}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </div>
        ))}
        <BreadcrumbSeparator/>

        <BreadcrumbItem>
          <BreadcrumbLink className="text-black">
            {currentPage}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
