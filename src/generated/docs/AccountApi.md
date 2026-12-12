# AccountApi

All URIs are relative to *https://euinvoiceapi.com*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**accountControllerGetCredits**](AccountApi.md#accountcontrollergetcredits) | **GET** /v1/account/credits | Get the current credit balance |
| [**accountControllerGetUsage**](AccountApi.md#accountcontrollergetusage) | **GET** /v1/account/usage | Get recent account usage |



## accountControllerGetCredits

> CreditsDto accountControllerGetCredits()

Get the current credit balance

Accepts either an API key header or the browser session cookie; costs zero credits.

### Example

```ts
import {
  Configuration,
  AccountApi,
} from '@euinvoiceapi/client';
import type { AccountControllerGetCreditsRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.accountControllerGetCredits();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**CreditsDto**](CreditsDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current credit balance. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  * X-Credits-Cost - Credits charged for this operation. This header may be absent when the request is rejected before credit accounting. <br>  * X-Credits-Remaining - Credit balance after the operation is charged. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## accountControllerGetUsage

> UsageDto accountControllerGetUsage()

Get recent account usage

Returns usage metadata only. Invoice contents and query strings are never included.

### Example

```ts
import {
  Configuration,
  AccountApi,
} from '@euinvoiceapi/client';
import type { AccountControllerGetUsageRequest } from '@euinvoiceapi/client';

async function example() {
  console.log("🚀 Testing @euinvoiceapi/client SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: ApiKeyAuth
    apiKey: "YOUR API KEY",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.accountControllerGetUsage();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**UsageDto**](UsageDto.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The 100 most recent usage records. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **401** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |
| **500** | Normalized API error response. |  * X-Trace-ID - Trace ID for correlating this request with application logs and retained traces. Include it when contacting support. This header may be absent when a request is rejected before the API observability interceptor. <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

