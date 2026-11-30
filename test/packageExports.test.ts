import { describe, expect, it } from "bun:test"
import * as root from "@adaptive-ds/gscc"
import * as domainOnboarding from "@adaptive-ds/gscc/domainOnboarding"
import * as mobileFriendlyTest from "@adaptive-ds/gscc/mobileFriendlyTest"
import * as searchAnalytics from "@adaptive-ds/gscc/searchAnalytics"
import * as sitemaps from "@adaptive-ds/gscc/sitemaps"
import * as sites from "@adaptive-ds/gscc/sites"
import * as urlInspection from "@adaptive-ds/gscc/urlInspection"

describe("package endpoint exports", () => {
  it("resolves each bare endpoint import to its emitted module", () => {
    expect(typeof root.packageVersion).toBe("string")
    expect(typeof sites.sitesList).toBe("function")
    expect(typeof sitemaps.sitemapsList).toBe("function")
    expect(typeof searchAnalytics.searchAnalyticsQuery).toBe("function")
    expect(typeof urlInspection.urlInspectionIndexInspect).toBe("function")
    expect(typeof mobileFriendlyTest.mobileFriendlyTestRun).toBe("function")
    expect(typeof domainOnboarding.cloudflareDnsTxtEnsure).toBe("function")
    expect(typeof domainOnboarding.googleSearchConsoleDomainOnboard).toBe("function")
    expect(typeof root.googleSearchConsoleOAuthAuthorizationCodeExchange).toBe("function")
    expect(typeof root.googleSearchConsoleOAuthCredentialsPersist).toBe("function")
  })
})
